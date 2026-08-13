import { Router } from 'express';
import * as authController from '../controllers/auth.controller.js';
import { validate } from '../middleware/validate.middleware.js';

import {
  registerSchema,
  customerLoginSchema
} from '../validators/auth.validator.js';

const router = Router();

router.post(
  '/register',
  (req, res, next) => {
    console.log('1. Route reached');
    next();
  },
  validate(registerSchema),
  (req, res, next) => {
    console.log('2. Validation passed');
    next();
  },
  authController.register
);

router.post(
  '/login',
  validate(customerLoginSchema),
  authController.loginAsCustomer
);


export default router;
