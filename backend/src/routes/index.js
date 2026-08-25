import { Router } from 'express';
import authRoutes from './auth.routes.js';
import managerRoutes from './manager.routes.js';
import customerRoutes from './customer.routes.js'
import transactionRoutes from './transaction.routes.js';
import loanRoutes from './loan.routes.js'

const router = Router();

router.use('/auth', authRoutes);
router.use('/admin',managerRoutes);
router.use('/customer',customerRoutes);
router.use('/transactions',transactionRoutes);
router.use('/loan',loanRoutes);

export default router;
