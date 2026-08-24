import {Router} from 'express';
import * as CustomerController from '../controllers/customer.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { requireRole } from '../middleware/role.middleware.js';


const router = Router();

router.get('/profile',
    authMiddleware,
    requireRole("customer"),
    CustomerController.getProfile
)

export default router;