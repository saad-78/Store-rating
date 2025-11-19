import { api } from '../utils/api';
import type { ApiResponse, User } from '../types';

export type LoginCredentials = {
  email: string;
  password: string;
};

export type SignupData = {
  name: string;
  email: string;
  address: string;
  password: string;
};

export type AuthResponse = {
  user: User;
  token: string;
};

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const { data } = await api.post<ApiResponse<AuthResponse>>('/auth/login', credentials);
    return data.data!;
  },

  signup: async (signupData: SignupData): Promise<AuthResponse> => {
    const { data } = await api.post<ApiResponse<AuthResponse>>('/auth/signup', signupData);
    return data.data!;
  },

  getProfile: async (): Promise<User> => {
    const { data } = await api.get<ApiResponse<User>>('/auth/profile');
    return data.data!;
  },

  changePassword: async (currentPassword: string, newPassword: string): Promise<void> => {
    await api.patch('/users/change-password', { currentPassword, newPassword });
  },
};
