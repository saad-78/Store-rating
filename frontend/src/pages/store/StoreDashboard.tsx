import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { storeService } from '../../services/store.service';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Spinner } from '../../components/ui/Spinner';
import { StarRating } from '../../components/ui/StarRating';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../components/ui/Table';
import { Star, Users } from 'lucide-react';
import { format } from 'date-fns';

const StoreDashboard: React.FC = () => {
  const { data: store, isLoading } = useQuery({
    queryKey: ['my-store'],
    queryFn: storeService.getMyStore,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!store) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No store found</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">{store.name}</h1>
        <p className="text-muted-foreground mt-1">{store.address}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average Rating</CardTitle>
            <Star className="h-5 w-5 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold mb-2">{store.averageRating.toFixed(2)}</div>
            <StarRating rating={store.averageRating || 0} readonly />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Ratings</CardTitle>
            <Users className="h-5 w-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{store.totalRatings}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Ratings</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {store.ratings && store.ratings.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {store.ratings.map((rating: any) => (
                  <TableRow key={rating.user.id}>
                    <TableCell className="font-medium">{rating.user.name}</TableCell>
                    <TableCell>{rating.user.email}</TableCell>
                    <TableCell>
                      <StarRating rating={rating.rating} readonly size="sm" />
                    </TableCell>
                    <TableCell>{format(new Date(rating.createdAt), 'MMM dd, yyyy')}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="p-12 text-center">
              <p className="text-muted-foreground">No ratings yet</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default StoreDashboard;
