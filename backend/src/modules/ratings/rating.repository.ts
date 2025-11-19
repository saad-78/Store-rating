import prisma from '../../config/database';

class RatingRepository {
  async create(userId: string, storeId: string, rating: number) {
    return prisma.rating.create({
      data: {
        userId,
        storeId,
        rating,
      },
    });
  }

  async update(userId: string, storeId: string, rating: number) {
    return prisma.rating.update({
      where: {
        userId_storeId: { userId, storeId },
      },
      data: { rating },
    });
  }

  async findByUserAndStore(userId: string, storeId: string) {
    return prisma.rating.findUnique({
      where: {
        userId_storeId: { userId, storeId },
      },
    });
  }

  async getTotalCount(): Promise<number> {
    return prisma.rating.count();
  }
}

export default new RatingRepository();
