import { z } from 'zod';

const passwordSchema = z
  .string()
  .min(8)
  .max(16)
  .regex(/[A-Z]/)
  .regex(/[!@#$%^&*(),.?":{}|<>]/);

export const createStoreSchema = z.object({
  body: z.object({
    name: z.string().min(20).max(60),
    email: z.string().email(),
    address: z.string().max(400),
    ownerName: z.string().min(20).max(60),
    ownerPassword: passwordSchema,
  }),
});

export const getStoresQuerySchema = z.object({
  query: z.object({
    name: z.string().optional(),
    address: z.string().optional(),
    page: z.string().transform(Number).optional(),
    limit: z.string().transform(Number).optional(),
    sortBy: z.string().optional(),
    sortOrder: z.enum(['asc', 'desc']).optional(),
  }),
});
