import type { ApiResponse, PaginatedResponse } from '@/types/api';
import { http } from '@/lib/http';
import type {
  CreatePurchaseInvoice,
  PurchaseInvoiceDto,
} from '@/types/dto/cost-manager';

export const getListPurchaseInvoice = async () => {
  const response =
    await http.get<PaginatedResponse<PurchaseInvoiceDto>>('/purchase-invoice');
  return response.data;
};

export const getPurchaseInvoice = async (id: string) => {
  const response = await http.get<PurchaseInvoiceDto>(
    `/purchase-invoice/${id}`
  );
  return response.data;
};

export const createPurchaseInvoice = async (data: CreatePurchaseInvoice) => {
  const response = await http.post<
    ApiResponse<{
      success: boolean;
      errors: ArrayLike<{
        rowIndex: number;
        messages: string[];
      }>;
    }>
  >('/purchase-invoice/import', data);

  return response.data.data;
};

export const updatePurchaseInvoice = async (
  id: string,
  data: CreatePurchaseInvoice
) => {
  const response = await http.patch<
    ApiResponse<{
      success: boolean;
      message: string;
      errors: ArrayLike<{
        rowIndex: number;
        messages: string[];
      }>;
    }>
  >(`/purchase-invoice/${id}`, data);

  return response.data.data;
};
