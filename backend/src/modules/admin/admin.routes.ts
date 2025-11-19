import { Router } from 'express';
import adminController from './admin.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { authorize } from '../../middlewares/rbac.middleware';
import { Role } from '@prisma/client';

const router = Router();

router.get('/dashboard', authenticate, authorize(Role.SYSTEM_ADMIN), adminController.getDashboard);

export default router;
