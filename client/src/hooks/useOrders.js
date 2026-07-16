import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { orderService } from '../services/orderService';

export const useOrders = () =>
  useQuery({
    queryKey: ['orders'],
    queryFn: () => orderService.getOrders().then(r => r.data.data),
    staleTime: 2 * 60 * 1000,
  });

export const useOrder = (id) =>
  useQuery({
    queryKey: ['order', id],
    queryFn: () => orderService.getOrderById(id).then(r => r.data.data),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });

export const useCancelOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => orderService.cancelOrder(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['orders'] }),
  });
};
