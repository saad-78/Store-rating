import ratingRepository from './rating.repository';
import storeRepository from '../stores/store.repository';

class RatingService {
  async submitRating(userId: string, storeId: string, rating: number) {
    // Verify store exists
    const store = await storeRepository.findById(storeId);
    if (!store) {
      throw new Error('Store not found');
    }

    // Check if rating already exists
    const existingRating = await ratingRepository.findByUserAndStore(userId, storeId);

    if (existingRating) {
      // Update existing rating
      return ratingRepository.update(userId, storeId, rating);
    } else {
      // Create new rating
      return ratingRepository.create(userId, storeId, rating);
    }
  }

  async getTotalRatingCount() {
    return ratingRepository.getTotalCount();
  }
}

export default new RatingService();
