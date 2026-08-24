import {Router} from 'express';
import * as transactionController from '../controllers/transaction.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { requireRole } from '../middleware/role.middleware.js';
import { validate } from '../middleware/validate.middleware.js';

import { sendMoneySchema, depositMoneySchema } from '../validators/transaction.validator.js';



const router = Router();

router.get(
    '/accounts/:accountNumber', 
    authMiddleware, 
    requireRole("manager"),
    transactionController.getAccountTransactionByFilters
);

router.post(
    '/accounts/:accountNumber/transfer',
    authMiddleware,
    requireRole("manager"),
    validate(sendMoneySchema),
    transactionController.transferMoney
);

router.post(
    '/accounts/:accountNumber/deposit',
    authMiddleware,
    requireRole("manager"),
    validate(depositMoneySchema),
    transactionController.depositMoney
);




export default router;