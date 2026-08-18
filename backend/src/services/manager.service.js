import db from '../models/index.js';
import AppError from '../utils/appError.util.js';
import { generateRandomPassword, hashPassword } from '../utils/password.util.js';
import { generateAccountNumber } from '../utils/AccountNumber.util.js';
import { sendRegistrationApprovedEmail } from './mail.service.js';

export const getCustomers = async (query) => {
    const { status } = query;

    return await db.Customer.findAll({
        where: { status: status },
        attributes: [
            "customerId",
            "customerCode",
            "firstName",
            "lastName",
            "email",
            "phoneNumber",
            "intendedAccountType",
            "status",
            "createdAt",
        ],
        order: [["createdAt", "DESC"]],
    });
}


export const approveCustomerRegistration = async (customerId) => {
    const customer = await db.Customer.findByPk(customerId);

    if (!customer) {
        throw new AppError("Customer not Found", 404);
    }

    if (customer.status != "pending") {
        throw new AppError(`Cannot approve — customer status is already ${customer.status}`, 409);
    }

    const temporaryPassword = generateRandomPassword();
    const passwordHash = await hashPassword(temporaryPassword);

    const transaction = await db.sequelize.transaction();
    let accountNum = null;

    try {

        await customer.update(
            { status: 'active', password: passwordHash },
            { transaction }
        );

        accountNum = generateAccountNumber(customer.customerCode);

        if (customer.intendedAccountType == 'savings') {
            await db.Account.create({
                accountNumber: accountNum,
                customerId: customerId,
                accountType: "savings",
                status: 'active'
            },
                { transaction }
            )

            await db.SavingsAccount.create({
                accountNumber: accountNum,
            }, { transaction })
        }
        else {
            await db.Account.create({
                accountNumber: accountNum,
                customerId: customerId,
                accountType: "loan",
                status: 'active'
            },
                { transaction }
            )

            await db.LoanAccount.create({
                accountNumber: accountNum,
            }, { transaction })

        }

        await transaction.commit();
    }
    catch (err) {
        await transaction.rollback();
        throw err;
    }

    await sendRegistrationApprovedEmail(customer.email, customer.firstName, {
        customerCode: customer.customerCode,
        accountNumber: accountNum,
        temporaryPassword: temporaryPassword,
    });

    return {
        customerId: customer.customerId,
        customerCode: customer.customerCode, 
        status: customer.status, 
        accountNumber: accountNum,
        message: "Customer Account is active"
    };

}