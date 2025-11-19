import { Router } from 'express';
import storeController from './store.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { authorize } from '../../middlewares/rbac.middleware';
import { validate } from '../../middlewares/validate.middleware';
import { createStoreSchema, getStoresQuerySchema } from './store.schema';
import { Role } from '@prisma/client';

const router = Router();

// Admin only - create store
router.post(
  '/',
  authenticate,
  authorize(Role.SYSTEM_ADMIN),
  validate(createStoreSchema),
  storeController.createStore
);

// All authenticated users - get all stores
router.get(
  '/',
  authenticate,
  validate(getStoresQuerySchema),
  storeController.getAllStores
);

// Store owner - get their own store
router.get('/my-store', authenticate, authorize(Role.STORE_OWNER), storeController.getMyStore);

// Admin only - get store by ID
router.get('/:id', authenticate, storeController.getStore);

export default router;
