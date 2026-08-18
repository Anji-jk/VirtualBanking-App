import { Router } from 'express';
import authRoutes from './auth.routes.js';
import managerRoutes from './manager.routes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/admin',managerRoutes);

export default router;
