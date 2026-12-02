import {
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { purchaseInvoiceApi } from './purchase-invoice.api';
import { purchaseInvoiceKeys } from './purchase-invoice.keys';

export const purchaseInvoiceQueries = {
  list: () =>
    queryOptions({
      queryKey: purchaseInvoiceKeys.lists(),
      queryFn: purchaseInvoiceApi.list,
    }),
  detail: (invoiceNumber: string) =>
    queryOptions({
      queryKey: purchaseInvoiceKeys.detail(invoiceNumber),
      queryFn: () => purchaseInvoiceApi.detail(invoiceNumber),
      enabled: !!invoiceNumber,
    }),
};

export const usePurchaseInvoicesQuery = () =>
  useQuery(purchaseInvoiceQueries.list());

export const usePurchaseInvoiceQuery = (invoiceNumber: string) =>
  useQuery(purchaseInvoiceQueries.detail(invoiceNumber));

export const useCreatePurchaseInvoiceMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: purchaseInvoiceApi.create,
    meta: { successMessage: 'Tạo hóa đơn mới thành công' },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: purchaseInvoiceKeys.lists() }),
  });
};

export const useUpdatePurchaseInvoiceMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: purchaseInvoiceApi.update,
    meta: { successMessage: 'Cập nhật hóa đơn thành công' },
    onSuccess: (_data, { invoiceNumber }) =>
      Promise.all([
        queryClient.invalidateQueries({
          queryKey: purchaseInvoiceKeys.lists(),
        }),
        queryClient.invalidateQueries({
          queryKey: purchaseInvoiceKeys.detail(invoiceNumber),
        }),
      ]),
  });
};
