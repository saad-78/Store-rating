import { z } from 'zod';
import { Role } from '@prisma/client';

const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .max(16, 'Password must not exceed 16 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[!@#$%^&*(),.?":{}|<>]/, 'Password must contain at least one special character');

export const createUserSchema = z.object({
  body: z.object({
    name: z.string().min(20).max(60),
    email: z.string().email(),
    address: z.string().max(400),
    password: passwordSchema,
    role: z.nativeEnum(Role).optional(),
  }),
});

export const getUsersQuerySchema = z.object({
  query: z.object({
    name: z.string().optional(),
    email: z.string().optional(),
    address: z.string().optional(),
    role: z.nativeEnum(Role).optional(),
    page: z.string().transform(Number).optional(),
    limit: z.string().transform(Number).optional(),
    sortBy: z.string().optional(),
    sortOrder: z.enum(['asc', 'desc']).optional(),
  }),
});
