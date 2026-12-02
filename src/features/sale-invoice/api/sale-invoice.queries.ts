import {
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { saleInvoiceApi } from './sale-invoice.api';
import { saleInvoiceKeys } from './sale-invoice.keys';

export const saleInvoiceQueries = {
  list: () =>
    queryOptions({
      queryKey: saleInvoiceKeys.lists(),
      queryFn: saleInvoiceApi.list,
    }),
  detail: (invoiceNumber: string) =>
    queryOptions({
      queryKey: saleInvoiceKeys.detail(invoiceNumber),
      queryFn: () => saleInvoiceApi.detail(invoiceNumber),
      enabled: !!invoiceNumber,
    }),
};

export const useSaleInvoicesQuery = () => useQuery(saleInvoiceQueries.list());

export const useSaleInvoiceQuery = (invoiceNumber: string) =>
  useQuery(saleInvoiceQueries.detail(invoiceNumber));

export const useCreateSaleInvoiceMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: saleInvoiceApi.create,
    meta: { successMessage: 'Tạo hóa đơn mới thành công' },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: saleInvoiceKeys.lists() }),
  });
};

export const useUpdateSaleInvoiceMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: saleInvoiceApi.update,
    meta: { successMessage: 'Cập nhật hóa đơn thành công' },
    onSuccess: (_data, { invoiceNumber }) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: saleInvoiceKeys.lists() }),
        queryClient.invalidateQueries({
          queryKey: saleInvoiceKeys.detail(invoiceNumber),
        }),
      ]),
  });
};
