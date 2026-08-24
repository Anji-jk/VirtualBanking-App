import { success } from "../utils/apiResponse.util.js";
import AppError from "../utils/appError.util.js";
import * as customerService from '../services/customer.service.js';
 
export const getProfile = async(req, res, next) => {
    try {
        const customerId = req.user.sub;
 
        const result = await customerService.getCustomerProfile(customerId);
 
        return success(res, result, 'Fetched customer profile successfully')
    } catch (err) {
        next(err);
    }
}