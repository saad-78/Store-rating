import { api } from '../utils/api';
import type { ApiResponse, DashboardStats, User } from '../types';

export type UserFilters = {
  name?: string;
  email?: string;
  address?: string;
  role?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
};

export type CreateUserData = {
  name: string;
  email: string;
  address: string;
  password: string;
  role?: string;
};

export const adminService = {
  getDashboardStats: async (): Promise<DashboardStats> => {
    const { data } = await api.get<ApiResponse<DashboardStats>>('/admin/dashboard');
    return data.data!;
  },

  getAllUsers: async (filters: UserFilters = {}) => {
    const { data } = await api.get<ApiResponse>('/users', { params: filters });
    return data.data;
  },

  getUserById: async (id: string): Promise<User> => {
    const { data } = await api.get<ApiResponse<User>>(`/users/${id}`);
    return data.data!;
  },

  createUser: async (userData: CreateUserData): Promise<User> => {
    const { data } = await api.post<ApiResponse<User>>('/users', userData);
    return data.data!;
  },

  deleteUser: async (id: string): Promise<void> => {
    await api.delete(`/users/${id}`);
  },
};
