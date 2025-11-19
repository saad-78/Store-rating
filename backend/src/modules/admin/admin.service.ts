import userRepository from '../users/user.repository';
import storeRepository from '../stores/store.repository';
import ratingRepository from '../ratings/rating.repository';

class AdminService {
  async getDashboardStats() {
    const [totalUsers, totalStores, totalRatings] = await Promise.all([
      userRepository.getTotalCount(),
      storeRepository.getTotalCount(),
      ratingRepository.getTotalCount(),
    ]);

    return {
      totalUsers,
      totalStores,
      totalRatings,
    };
  }
}

export default new AdminService();
