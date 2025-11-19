import { Router } from 'express';
import authController from './auth.controller';
import { validate } from '../../middlewares/validate.middleware';
import { signupSchema, loginSchema } from './auth.schema';
import { authenticate } from '../../middlewares/auth.middleware';

const router = Router();

router.post('/signup', validate(signupSchema), authController.signup);
router.post('/login', validate(loginSchema), authController.login);
router.get('/profile', authenticate, authController.getProfile);

export default router;
