import storeRepository, { CreateStoreData, StoreFilters } from './store.repository';
import userRepository from '../users/user.repository';
import { Role } from '@prisma/client';
import { hashPassword } from '../../utils/password.util';

class StoreService {
  async createStore(data: CreateStoreData & { ownerName: string; ownerPassword: string }) {
    const { ownerName, ownerPassword, ...storeData } = data;

    // Check if email is already used
    const existingUser = await userRepository.findByEmail(storeData.email);
    if (existingUser) {
      throw new Error('Email already in use');
    }

    // Create store owner user
    const hashedPassword = await hashPassword(ownerPassword);
    const owner = await userRepository.create({
      name: ownerName,
      email: storeData.email,
      password: hashedPassword,
      address: storeData.address,
      role: Role.STORE_OWNER,
    });

    // Create store
    const store = await storeRepository.create({
      ...storeData,
      ownerId: owner.id,
    });

    return store;
  }

  async getStoreById(id: string) {
    const store = await storeRepository.findById(id);
    if (!store) {
      throw new Error('Store not found');
    }

    const totalRating = store.ratings.reduce((sum, r) => sum + r.rating, 0);
    const averageRating = store.ratings.length > 0 ? totalRating / store.ratings.length : 0;

    return {
      ...store,
      averageRating: Number(averageRating.toFixed(2)),
      totalRatings: store.ratings.length,
    };
  }

  async getAllStores(filters: StoreFilters, userId?: string) {
    return storeRepository.findAll(filters, userId);
  }

  async getStoreByOwnerId(ownerId: string) {
    const store = await storeRepository.findByOwnerId(ownerId);
    if (!store) {
      throw new Error('Store not found');
    }

    const totalRating = store.ratings.reduce((sum, r) => sum + r.rating, 0);
    const averageRating = store.ratings.length > 0 ? totalRating / store.ratings.length : 0;

    return {
      ...store,
      averageRating: Number(averageRating.toFixed(2)),
      totalRatings: store.ratings.length,
    };
  }

  async getTotalStoreCount() {
    return storeRepository.getTotalCount();
  }
}

export default new StoreService();
