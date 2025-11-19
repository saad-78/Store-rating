import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { storeService } from '../../services/store.service';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../components/ui/Table';
import { Spinner } from '../../components/ui/Spinner';
import { StarRating } from '../../components/ui/StarRating';
import { Modal } from '../../components/ui/Modal';
import { useDebounce } from '../../hooks/useDebounce';
import { Plus, Search } from 'lucide-react';
import { toast } from 'sonner';

const createStoreSchema = z.object({
  name: z.string().min(20).max(60),
  email: z.string().email(),
  address: z.string().max(400),
  ownerName: z.string().min(20).max(60),
  ownerPassword: z
    .string()
    .min(8)
    .max(16)
    .regex(/[A-Z]/)
    .regex(/[!@#$%^&*(),.?":{}|<>]/),
});

type CreateStoreForm = z.infer<typeof createStoreSchema>;

const ManageStores: React.FC = () => {
  const [searchName, setSearchName] = useState('');
  const [searchAddress, setSearchAddress] = useState('');
  const [page, setPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const queryClient = useQueryClient();

  const debouncedName = useDebounce(searchName);
  const debouncedAddress = useDebounce(searchAddress);

  const { data, isLoading } = useQuery({
    queryKey: ['stores', debouncedName, debouncedAddress, page],
    queryFn: () => storeService.getAllStores({ name: debouncedName, address: debouncedAddress, page, limit: 10 }),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreateStoreForm>({
    resolver: zodResolver(createStoreSchema),
  });

  const createMutation = useMutation({
    mutationFn: storeService.createStore,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stores'] });
      toast.success('Store created successfully');
      setIsModalOpen(false);
      reset();
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to create store');
    },
  });

  const onSubmit = (data: CreateStoreForm) => {
    createMutation.mutate(data);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Manage Stores</h1>
          <p className="text-muted-foreground mt-1">View and manage all registered stores</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Store
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Search Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by store name..."
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by address..."
                value={searchAddress}
                onChange={(e) => setSearchAddress(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-12">
              <Spinner size="lg" />
            </div>
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Store Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Address</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Total Ratings</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data?.stores?.length > 0 ? (
                    data.stores.map((store: any) => (
                      <TableRow key={store.id}>
                        <TableCell className="font-medium">{store.name}</TableCell>
                        <TableCell>{store.email}</TableCell>
                        <TableCell className="max-w-xs truncate">{store.address}</TableCell>
                        <TableCell>
                          <StarRating rating={store.averageRating} readonly size="sm" />
                        </TableCell>
                        <TableCell>{store.totalRatings}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell 
                      //@ts-ignore
                      colSpan={5} className="text-center py-8 text-muted-foreground">
                        No stores found. Click "Add Store" to create one.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
              {data?.pagination && (
                <div className="flex items-center justify-between px-6 py-4 border-t">
                  <p className="text-sm text-muted-foreground">
                    Showing {data.stores.length} of {data.pagination.total} stores
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={page === 1}
                      onClick={() => setPage(page - 1)}
                    >
                      Previous
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={page >= data.pagination.totalPages}
                      onClick={() => setPage(page + 1)}
                    >
                      Next
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {/* Add Store Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Store">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Store Name"
            placeholder="Amazing Electronics Store"
            error={errors.name?.message}
            {...register('name')}
          />
          <Input
            type="email"
            label="Store Email"
            placeholder="store@example.com"
            error={errors.email?.message}
            {...register('email')}
          />
          <Input
            label="Address"
            placeholder="456 Store Street, City"
            error={errors.address?.message}
            {...register('address')}
          />
          <div className="border-t pt-4">
            <p className="text-sm font-medium mb-3">Store Owner Details</p>
            <div className="space-y-4">
              <Input
                label="Owner Name"
                placeholder="Store Owner Full Name Here"
                error={errors.ownerName?.message}
                {...register('ownerName')}
              />
              <Input
                type="password"
                label="Owner Password"
                placeholder="••••••••"
                error={errors.ownerPassword?.message}
                {...register('ownerPassword')}
              />
            </div>
          </div>
          <div className="flex gap-2 pt-4">
            <Button type="submit" className="flex-1" isLoading={createMutation.isPending}>
              Create Store
            </Button>
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ManageStores;
