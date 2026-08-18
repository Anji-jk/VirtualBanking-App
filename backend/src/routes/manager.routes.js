import {Router} from 'express';
import * as ManagerController from '../controllers/manager.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { requireRole } from '../middleware/role.middleware.js';


const router = Router();

router.get(
    '/customers', 
    authMiddleware, 
    requireRole("manager"),
    ManagerController.getCustomersForAdmin
);

router.patch(
    '/customers/:customerId/approve',
    authMiddleware,
    requireRole('manager'),
    ManagerController.approveCustomer
);

router.patch(
    '/customers/:customerId/reject',
    authMiddleware,
    requireRole('manager'),
    ManagerController.rejectCustomer
);

export default router;