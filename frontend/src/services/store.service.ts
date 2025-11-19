import { api } from '../utils/api';
import type { ApiResponse, Store } from '../types';

export type StoreFilters = {
  name?: string;
  address?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
};

export type CreateStoreData = {
  name: string;
  email: string;
  address: string;
  ownerName: string;
  ownerPassword: string;
};

export const storeService = {
  getAllStores: async (filters: StoreFilters = {}) => {
    const { data } = await api.get<ApiResponse>('/stores', { params: filters });
    return data.data;
  },

  getStoreById: async (id: string): Promise<Store> => {
    const { data } = await api.get<ApiResponse<Store>>(`/stores/${id}`);
    return data.data!;
  },

  getMyStore: async () => {
    const { data } = await api.get<ApiResponse>('/stores/my-store');
    return data.data;
  },

  createStore: async (storeData: CreateStoreData): Promise<Store> => {
    const { data } = await api.post<ApiResponse<Store>>('/stores', storeData);
    return data.data!;
  },
};
