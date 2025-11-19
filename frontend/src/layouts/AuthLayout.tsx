import React from 'react';
import { Outlet } from 'react-router-dom';
import { Star } from 'lucide-react';

export const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-primary text-primary-foreground p-3 rounded-full">
              <Star className="h-8 w-8" />
            </div>
          </div>
          <h1 className="text-3xl font-bold">StoreRating Platform</h1>
          <p className="text-muted-foreground mt-2">Discover and review amazing stores</p>
        </div>
        <Outlet />
      </div>
    </div>
  );
};
