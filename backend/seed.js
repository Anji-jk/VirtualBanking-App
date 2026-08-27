
import { faker } from '@faker-js/faker';
import db from './src/models/index.js';
import {
  submitLoanRequest,
  approveLoanRequest,
  rejectLoanRequest,
  payEmiInstallment,
} from './src/services/loan.service.js';
import {
  generateCustomerCode,
  generateAccountNumber,
  generateReferenceNumber,
} from './src/utils/transaction.util.js';

// ─── Config ──────────────────────────────────────────────────────
const NUM_CUSTOMERS = 100; // Adjust count as needed
const LOAN_TYPE_IDS = [1, 2, 3, 4, 5];

// ─── Uniqueness Guards ───────────────────────────────────────────
const usedEmails = new Set();
const usedPhones = new Set();
const usedAadhaar = new Set();

function uniqueEmail(first, last) {
  let email;
  do {
    email = faker.internet
      .email({ firstName: first, lastName: last, provider: 'example.com' })
      .toLowerCase();
  } while (usedEmails.has(email));
  usedEmails.add(email);
  return email;
}

function uniquePhone() {
  let phone;
  do {
    phone = faker.helpers.arrayElement(['6', '7', '8', '9']) + faker.string.numeric(9);
  } while (usedPhones.has(phone));
  usedPhones.add(phone);
  return phone;
}

function uniqueAadhaar() {
  let aadhaar;
  do {
    aadhaar = faker.string.numeric(12);
  } while (usedAadhaar.has(aadhaar));
  usedAadhaar.add(aadhaar);
  return aadhaar;
}

// ─── Helper: Deposit into Savings Account ───────────────────────
async function depositToSavings(savingsAccount, amount, channel = 'UPI', txDate = new Date()) {
  const current = parseFloat(savingsAccount.currentBalance);
  const newBalance = current + amount;

  await savingsAccount.update({ currentBalance: newBalance });

  await db.SavingsTransaction.create({
    transactionId: generateReferenceNumber('TXN'),
    accountNumber: savingsAccount.accountNumber,
    transactionType: 'deposit',
    amount,
    balanceAfter: newBalance,
    referenceNumber: generateReferenceNumber('REF'),
    channel,
    description: 'Seed data: initial/top-up deposit',
    status: 'completed',
    createdAt: txDate,
  });

  return savingsAccount;
}

// ─── Main Customer Creation Routine ─────────────────────────────
async function seedCustomerWithAccounts() {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const intendedAccountType = faker.helpers.arrayElement(['savings', 'loan']);
  
  // Variety in customer statuses
  const customerStatus = faker.helpers.weightedArrayElement([
    { value: 'active', weight: 8 },
    { value: 'pending', weight: 1 },
    { value: 'suspended', weight: 1 },
  ]);

  // Generate date in the past 2 years for wider month/year coverage
  const createdAt = faker.date.past({ years: 2 });

  // 1. Generate customer code using database transaction lock sequence
  let customerCode = null;
  const customer = await db.sequelize.transaction(async (t) => {
    customerCode = await generateCustomerCode(t);

    return db.Customer.create(
      {
        customerCode,
        firstName,
        lastName,
        email: uniqueEmail(firstName, lastName),
        phoneNumber: uniquePhone(),
        dateOfBirth: faker.date.birthdate({ min: 21, max: 65, mode: 'age' }),
        aadhaarId: uniqueAadhaar(),
        address: faker.location.streetAddress(),
        city: faker.location.city(),
        state: faker.location.state(),
        country: 'India',
        postalCode: faker.string.numeric(6),
        intendedAccountType,
        status: customerStatus,
        createdAt,
      },
      { transaction: t }
    );
  });

  // 2. Generate Savings Account
  const savingsAccountNumber = generateAccountNumber(customerCode);
  await db.Account.create({
    accountNumber: savingsAccountNumber,
    customerId: customer.customerId,
    accountType: 'savings',
    status: customerStatus === 'suspended' ? 'suspended' : 'active',
    createdAt,
  });

  const savingsAccount = await db.SavingsAccount.create({
    accountNumber: savingsAccountNumber,
    currentBalance: 0,
    createdAt,
  });

  // Seed varied deposit counts and history
  const depositCount = faker.number.int({ min: 2, max: 6 });
  for (let i = 0; i < depositCount; i++) {
    const depositDate = faker.date.between({ from: createdAt, to: new Date() });
    await depositToSavings(
      savingsAccount,
      faker.number.int({ min: 1000, max: 50000 }),
      faker.helpers.arrayElement(['UPI', 'IMPS', 'NEFT', 'ATM', 'BRANCH']),
      depositDate
    );
  }

  // 3. Optional Loan Account Container
  let loanAccountNumber = null;
  if (intendedAccountType === 'loan' || faker.datatype.boolean(0.35)) {
    // Offset standard savings account number to prevent collision
    loanAccountNumber = (BigInt(savingsAccountNumber) + 1n).toString();

    await db.Account.create({
      accountNumber: loanAccountNumber,
      customerId: customer.customerId,
      accountType: 'loan',
      status: 'active',
      createdAt,
    });

    await db.LoanAccount.create({
      accountNumber: loanAccountNumber,
      createdAt,
    });
  }

  return { customer, savingsAccount, loanAccountNumber };
}

// ─── Loan Lifecycle Routine ──────────────────────────────────────
async function seedLoanLifecycleFor(customer, savingsAccount) {
  const loanTypeId = faker.helpers.arrayElement(LOAN_TYPE_IDS);
  const requestedAmount = faker.number.int({ min: 50000, max: 1500000 });
  const tenureMonths = faker.helpers.arrayElement([12, 24, 36, 48, 60]);

  await depositToSavings(
    savingsAccount,
    faker.number.int({ min: 20000, max: 100000 }),
    'BRANCH'
  );

  const loanRequest = await submitLoanRequest(customer.customerId, {
    loanTypeId,
    requestedAmount,
    tenureMonths,
    purpose: faker.lorem.sentence(),
    linkedSavingsAccountNumber: savingsAccount.accountNumber,
    remarks: null,
  });

  const outcome = faker.helpers.weightedArrayElement([
    { value: 'approve', weight: 7 },
    { value: 'reject', weight: 2 },
    { value: 'pending', weight: 1 },
  ]);

  if (outcome === 'reject') {
    await rejectLoanRequest(loanRequest.requestId, faker.lorem.sentence());
    return;
  }

  if (outcome === 'pending') {
    return; // Leave in pending state for admin queue testing
  }

  const { accountNumber: loanAccountNumber } = await approveLoanRequest(
    loanRequest.requestId
  ).then((r) => ({ accountNumber: r.accountNumber }));

  const schedule = await db.LoanEmiSchedule.findAll({
    where: { accountNumber: loanAccountNumber },
    order: [['installmentNumber', 'ASC']],
  });

  const paidCount = faker.number.int({ min: 0, max: Math.min(6, schedule.length) });
  for (let i = 0; i < paidCount; i++) {
    try {
      await payEmiInstallment(schedule[i].scheduleId);
    } catch (err) {
      break;
    }
  }
}

// ─── Main Seed Execution ──────────────────────────────────────────
async function seed() {
  await db.sequelize.authenticate();
  console.log('DB connected. Seeding customers...');

  for (let i = 0; i < NUM_CUSTOMERS; i++) {
    const { customer, savingsAccount, loanAccountNumber } =
      await seedCustomerWithAccounts();

    if (loanAccountNumber) {
      await seedLoanLifecycleFor(customer, savingsAccount);
    }

    if ((i + 1) % 10 === 0 || i === NUM_CUSTOMERS - 1) {
      console.log(`  Seeded ${i + 1}/${NUM_CUSTOMERS} customers...`);
    }
  }

  console.log('Seeding finished successfully.');
  await db.sequelize.close();
}

seed().catch(async (err) => {
  console.error('Seeding failed:', err);
  await db.sequelize.close();
  process.exit(1);
});