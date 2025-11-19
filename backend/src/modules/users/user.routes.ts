import { Router } from 'express';
import userController from './user.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { authorize } from '../../middlewares/rbac.middleware';
import { validate } from '../../middlewares/validate.middleware';
import { createUserSchema, getUsersQuerySchema } from './user.schema';
import { changePasswordSchema } from '../auth/auth.schema';
import { Role } from '@prisma/client';

const router = Router();

// Admin only - create new user
router.post(
  '/',
  authenticate,
  authorize(Role.SYSTEM_ADMIN),
  validate(createUserSchema),
  userController.createUser
);

// Admin only - get all users
router.get(
  '/',
  authenticate,
  authorize(Role.SYSTEM_ADMIN),
  validate(getUsersQuerySchema),
  userController.getAllUsers
);

// Admin only - get user by ID
router.get('/:id', authenticate, authorize(Role.SYSTEM_ADMIN), userController.getUser);

// Authenticated users - change own password
router.patch(
  '/change-password',
  authenticate,
  validate(changePasswordSchema),
  userController.changePassword
);

// Admin only - delete user
router.delete('/:id', authenticate, authorize(Role.SYSTEM_ADMIN), userController.deleteUser);

export default router;
