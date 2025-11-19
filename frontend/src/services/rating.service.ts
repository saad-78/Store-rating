import { api } from '../utils/api';
import type { ApiResponse, Rating } from '../types';

export const ratingService = {
  submitRating: async (storeId: string, rating: number): Promise<Rating> => {
    const { data } = await api.post<ApiResponse<Rating>>('/ratings', { storeId, rating });
    return data.data!;
  },
};
