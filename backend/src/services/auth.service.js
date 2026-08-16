import { Op } from 'sequelize'
import db from '../models/index.js';
import AppError from '../utils/appError.util.js';
import { comparePassword } from '../utils/password.util.js';
import { application } from 'express';
import { signAccessToken } from '../utils/jwt.util.js';
import {sendRegistrationReceivedEmail} from './mail.service.js'


export const registerCustomer = async (registrationData, kycFilePath=null) => {
  // check existing customer with same mail or phone
  const existingCustomer = await db.Customer.findOne({
    where: {
      [Op.or]: [
        { email: registrationData.email },
        { phoneNumber: registrationData.phoneNumber },
        { aadhaarId: registrationData.aadhaarId },
      ]
    }
  });

  if (existingCustomer) {
    throw new AppError('Email, phone number, or Aadhaar ID already registered', 409);

  }

  const customer = await db.Customer.create({
    firstName: registrationData.firstName,
    lastName: registrationData.lastName,
    email: registrationData.email,
    phoneNumber: registrationData.phoneNumber,
    dateOfBirth: registrationData.dateOfBirth,
    aadhaarId: registrationData.aadhaarId,
    address: registrationData.address,
    city: registrationData.city,
    state: registrationData.state,
    country: registrationData.country,
    postalCode: registrationData.postalCode,
    intendedAccountType: registrationData.intendedAccountType,
    kycFilePath: kycFilePath,// kycFilePath.replace(/\\/g, '/') || null,
    password: null,
    status: 'pending',
    mustResetPassword: false,
  });

  // 3. Notify the customer their request was received.
  sendRegistrationReceivedEmail(customer.email,customer.firstName);

  return {
    customerId: customer.customerId,
    status: customer.status,
    message: 'Registration submitted. Awaiting manager approval.'
  }
};

export const loginCustomer = async (loginData) => {
  // const { customerId, password } = loginData;

  // const customer = db.Customer.findByPk(customerId);

  const { email, password } = loginData;

  const customer = db.Customer.findOne({email});

  if (!customer || !customer.password || customer.status !== 'active') {
    throw new AppError('Invalid Credentials', 401);
  }

  const isMatch = await comparePassword(password, customer.password);

  if (!isMatch) {
    throw new AppError('Invalid Credentials', 401)
  }

  await customer.update({
    lastLoginAt: new date()
  });

  const token = signAccessToken({
    sub: customer.customerId,
    role: 'customer'
  });

  return {
    token,
    user: {
      customerId: customer.customerId,
      firstName: customer.firstName,
      lastName: customer.lastName,
      email: customer.email,
      role: 'customer',
      mustResetPassword: customer.mustResetPassword,
    }
  }
};


export const loginManager = async(managerData) => {
  const {username, password} = managerData;
  const adminUserName = process.env.ADMIN_USERNAME;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if(username !== adminUserName || password !== adminPassword){
    throw new AppError('Invalid Credentials', 401)
  }

  const token = signAccessToken({
    sub: username,
    role: 'manager',
  });

  return {
    token,
    user:{
      username,
      role:'manager'
    }
  }
  
}

