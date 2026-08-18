import { transporter } from '../config/mail.config.js';

const FROM_ADDRESS = process.env.EMAIL_FROM || 'TestBank <no-reply@testbank.local>';

export const sendMail = async ({ to, subject, html }) => {
  try {
    const info = await transporter.sendMail({ from: FROM_ADDRESS, to, subject, html });
    console.log('email sent successfully',info);
  }
  catch (err) {
    console.error(`Failed to send email to ${to}:`, err.message);
  }
}

export const sendRegistrationReceivedEmail = async (toEmail, firstName) => {
  await sendMail({
    to: toEmail,
    subject: 'VTBank — Registration Received',
    html: `<p>Hi ${firstName},</p>
     <p>We've received your registration request. It's now awaiting review by bank manager.
     You'll receive another email once a decision has been made.</p>
     <p>— VTBank</p>`
  });
}

export const sendRegistrationApprovedEmail = async (toEmail, firstName, { customerCode, accountNumber, temporaryPassword }) => {
  await sendMail({
    to: toEmail,
    subject: 'VTBank — Registration Approved',
    html: `<p>Hi ${firstName},</p>
     <p>Your registration has been approved. Here are your account details:</p>
     <ul>
       <li><strong>Customer ID:</strong> ${customerCode}</li>
       <li><strong>Account Number:</strong> ${accountNumber}</li>
       <li><strong>Temporary Password:</strong> ${temporaryPassword}</li>
     </ul>
     <p>Please log in and change your password on first login — this temporary password can only be used once.</p>
     <p>—  VTBank</p>`
  });
}

async function sendRegistrationRejectedEmail(toEmail, firstName, reason) {
  await sendMail({
    to: toEmail,
    subject: 'VTBank — Registration Not Approved',
    html: `<p>Hi ${firstName},</p>
     <p>Unfortunately, your registration request was not approved.</p>
     <p><strong>Reason:</strong> ${reason}</p>
     <p>You're welcome to correct the issue and register again.</p>
     <p>— VTBank</p>`
  });
}

