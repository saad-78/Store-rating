import prisma from '../../config/database';
import { Store } from '@prisma/client';

export interface CreateStoreData {
  name: string;
  email: string;
  address: string;
  ownerId: string;
}

export interface StoreFilters {
  name?: string;
  address?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

class StoreRepository {
  async create(data: CreateStoreData): Promise<Store> {
    return prisma.store.create({
      data,
    });
  }

  async findById(id: string) {
    return prisma.store.findUnique({
      where: { id },
      include: {
        owner: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        ratings: {
          select: {
            rating: true,
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
            createdAt: true,
          },
        },
      },
    });
  }

  async findByOwnerId(ownerId: string) {
    return prisma.store.findUnique({
      where: { ownerId },
      include: {
        ratings: {
          select: {
            rating: true,
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
            createdAt: true,
          },
        },
      },
    });
  }

  async findAll(filters: StoreFilters, userId?: string) {
    const {
      name,
      address,
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = filters;

    // ✅ Convert to numbers explicitly
    const pageNum = Number(page);
    const limitNum = Number(limit);
    const skip = (pageNum - 1) * limitNum;

    const where: any = {};

    if (name) {
      where.name = { contains: name, mode: 'insensitive' };
    }
    if (address) {
      where.address = { contains: address, mode: 'insensitive' };
    }

    const [stores, total] = await Promise.all([
      prisma.store.findMany({
        where,
        skip,
        take: limitNum, // ✅ Now it's a number
        orderBy: { [sortBy]: sortOrder },
        include: {
          ratings: {
            select: {
              rating: true,
              userId: true,
            },
          },
        },
      }),
      prisma.store.count({ where }),
    ]);

    // Calculate average rating and user's rating for each store
    const storesWithRatings = stores.map((store) => {
      const totalRating = store.ratings.reduce((sum, r) => sum + r.rating, 0);
      const avgRating = store.ratings.length > 0 ? totalRating / store.ratings.length : 0;
      const userRating = userId
        ? store.ratings.find((r) => r.userId === userId)?.rating || null
        : null;

      return {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        averageRating: Number(avgRating.toFixed(2)),
        totalRatings: store.ratings.length,
        userRating,
        createdAt: store.createdAt,
      };
    });

    return {
      stores: storesWithRatings,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum),
      },
    };
  }

  async getTotalCount(): Promise<number> {
    return prisma.store.count();
  }
}

export default new StoreRepository();
