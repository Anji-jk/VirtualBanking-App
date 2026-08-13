import AppError from '../utils/appError.util.js';
import db from '../models/index.js';

export const requireOwnership = (paramName = 'customerId') => {
  return async (req, res, next) => {
    try {
      if (!req.user) {
        throw new AppError('Unauthorized', 401);
      }

      if (req.user.role === 'manager') {
        return next();
      }

      const resourceCustomerId = Number(
        req.params[paramName] ?? req.body[paramName] ?? req.query[paramName]
      );

      if (!resourceCustomerId || resourceCustomerId !== Number(req.user.sub)) {
        throw new AppError('Forbidden', 403);
      }

      return next();
    } catch (error) {
      return next(error);
    }
  };
};

export const requireAccountOwnership = (paramName = 'accountNumber') => {
  return async (req, res, next) => {
    try {
      if (!req.user) {
        throw new AppError('Unauthorized', 401);
      }

      if (req.user.role === 'manager') {
        return next();
      }

      const accountNumber = req.params[paramName] ?? req.body[paramName] ?? req.query[paramName];

      if (!accountNumber) {
        throw new AppError('Account number is required', 400);
      }

      const account = await db.Account.findByPk(accountNumber);

      if (!account || account.customerId !== Number(req.user.sub)) {
        throw new AppError('Forbidden', 403);
      }

      req.account = account;
      return next();
    } catch (error) {
      return next(error);
    }
  };
};
