import { Router } from 'express';
import ratingController from './rating.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { authorize } from '../../middlewares/rbac.middleware';
import { validate } from '../../middlewares/validate.middleware';
import { submitRatingSchema } from './rating.schema';
import { Role } from '@prisma/client';

const router = Router();

// Normal users only - submit/update rating
router.post(
  '/',
  authenticate,
  authorize(Role.NORMAL_USER),
  validate(submitRatingSchema),
  ratingController.submitRating
);

export default router;
