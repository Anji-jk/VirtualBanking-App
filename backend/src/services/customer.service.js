import db from '../models/index.js';
import AppError from '../utils/appError.util.js';

export const getCustomerProfile = async (customerId) =>{
    console.log(customerId);
    const customer = await db.Customer.findByPk(customerId, {
        attributes: { exclude: ['password'] },
    });

    if (!customer){
        throw new AppError('customer not found', 404);
    }

    const accounts = await db.Account.findAll({
        where: {customerId: customerId},
        include:[{model:db.SavingsAccount}]
    });

    return {customer, accounts};

}