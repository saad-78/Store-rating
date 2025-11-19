import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { storeService } from '../../services/store.service';
import { ratingService } from '../../services/rating.service';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { StarRating } from '../../components/ui/StarRating';
import { Spinner } from '../../components/ui/Spinner';
import { useDebounce } from '../../hooks/useDebounce';
import { Search, MapPin } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '../../components/ui/Button';

const StoreList: React.FC = () => {
  const [searchName, setSearchName] = useState('');
  const [searchAddress, setSearchAddress] = useState('');
  const queryClient = useQueryClient();

  const debouncedName = useDebounce(searchName);
  const debouncedAddress = useDebounce(searchAddress);

  const { data, isLoading } = useQuery({
    queryKey: ['user-stores', debouncedName, debouncedAddress],
    queryFn: () => storeService.getAllStores({ name: debouncedName, address: debouncedAddress }),
  });

  const ratingMutation = useMutation({
    mutationFn: ({ storeId, rating }: { storeId: string; rating: number }) =>
      ratingService.submitRating(storeId, rating),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-stores'] });
      toast.success('Rating submitted successfully!');
    },
    onError: () => toast.error('Failed to submit rating'),
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Discover Stores</h1>
        <p className="text-muted-foreground mt-1">Browse and rate amazing stores</p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search stores..."
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by location..."
                value={searchAddress}
                onChange={(e) => setSearchAddress(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {isLoading ? (
        <div className="py-12">
          <Spinner size="lg" />
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {data?.stores?.map((store: any) => (
            <Card key={store.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">{store.name}</CardTitle>
                <CardDescription className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {store.address}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Overall Rating</p>
                  <StarRating rating={store.averageRating} readonly />
                  <p className="text-xs text-muted-foreground mt-1">{store.totalRatings} ratings</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Your Rating</p>
                  <StarRating
                    rating={store.userRating || 0}
                    onRatingChange={(rating) => ratingMutation.mutate({ storeId: store.id, rating })}
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
export default StoreList;