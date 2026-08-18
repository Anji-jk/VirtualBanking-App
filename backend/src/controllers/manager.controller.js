import { success } from "../utils/apiResponse.util.js";
import AppError from "../utils/appError.util.js";
import * as managerService from '../services/manager.service.js'


export const getCustomersForAdmin = async (req, res, next) => {
    try {
        if (!req.query) {
            throw new AppError("Can't find any registarions", 400);
        }

        const result = await managerService.getCustomers(req.query);
        return success(res, result, 'Fetched customers successfully')

    }
    catch (err) {
        return next(err);
    }
}


export const approveCustomer = async (req, res, next) => {

    try {
        const { customerId } = req.params;

        if (!customerId) {
            throw new AppError("Can't find any customer Id", 400);
        }

        const result = await managerService.approveCustomerRegistration(customerId);
        return success(res, result, "Approved Customers Successfully");

    }
    catch (err) {
        return next(err);
    }
}

export const rejectCustomer = async (req, res, next) => {

    try {
        const { customerId } = req.params;

        if (!customerId) {
            throw new AppError("Can't find any customer Id", 400);
        }

        const result = { message: "rejected customer" }
        return success(res, result, "rejected Customers Successfully");

    }
    catch (err) {
        return next(err);
    }
}