import { Router } from 'express';
import authRoutes from './auth.routes.js';
import managerRoutes from './manager.routes.js';
import customerRoutes from './customer.routes.js'
import transactionRoutes from './transaction.routes.js'

const router = Router();

router.use('/auth', authRoutes);
router.use('/admin',managerRoutes);
router.use('/customer',customerRoutes);
router.use('/transactions',transactionRoutes);

export default router;
