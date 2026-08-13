import { verifyToken } from '../utils/jwt.util.js';
import { authCookieName } from '../config/jwt.config.js';
import AppError from '../utils/appError.util.js';

export const authMiddleware = (req, res, next) => {
  try {
    const token = req.cookies?.[authCookieName];

    if (!token) {
      throw new AppError('Unauthorized', 401);
    }

    const decoded = verifyToken(token);
    req.user = {
      sub: decoded.sub,
      role: decoded.role,
    };

    return next();
  } catch (error) {
    if (error instanceof AppError) {
      return next(error);
    }
    return next(new AppError('Unauthorized', 401));
  }
};
