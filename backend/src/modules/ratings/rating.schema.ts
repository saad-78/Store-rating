import { z } from 'zod';

export const submitRatingSchema = z.object({
  body: z.object({
    storeId: z.string().uuid('Invalid store ID'),
    rating: z.number().int().min(1, 'Rating must be at least 1').max(5, 'Rating must be at most 5'),
  }),
});
