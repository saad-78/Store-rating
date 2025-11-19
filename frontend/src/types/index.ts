// Use const object for Role
export const Role = {
  SYSTEM_ADMIN: 'SYSTEM_ADMIN',
  NORMAL_USER: 'NORMAL_USER',
  STORE_OWNER: 'STORE_OWNER',
} as const;

export type Role = (typeof Role)[keyof typeof Role];

// ✅ Change 'interface' to 'type' for ALL types
export type User = {
  id: string;
  name: string;
  email: string;
  address: string;
  role: Role;
  createdAt: string;
};

export type Store = {
  id: string;
  name: string;
  email: string;
  address: string;
  averageRating: number;
  totalRatings: number;
  userRating?: number | null;
  createdAt: string;
};

export type Rating = {
  id: string;
  rating: number;
  userId: string;
  storeId: string;
  createdAt: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
};

export type DashboardStats = {
  totalUsers: number;
  totalStores: number;
  totalRatings: number;
};

// ✅ THIS IS THE KEY - Use 'type' not 'interface'
export type ApiResponse<T = any> = {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
};

export type PaginatedResponse<T> = {
  items: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
};
