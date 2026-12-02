import type { ApiResponse, PaginatedResponse } from '@/types/api';
import { http } from '@/lib/http';
import type {
  CreateSaleInvoice,
  SaleInvoiceDto,
} from '@/types/dto/sale-manager';

export const getListSaleInvoice = async () => {
  const response =
    await http.get<PaginatedResponse<SaleInvoiceDto>>('/sale-invoice');
  return response.data;
};

export const getSaleInvoice = async (id: string) => {
  const response = await http.get<SaleInvoiceDto>(`/sale-invoice/${id}`);
  return response.data;
};

export const updateSaleInvoice = async (
  id: string,
  data: CreateSaleInvoice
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
  >(`/sale-invoice/${id}`, data);

  return response.data.data;
};

// export const createSaleInvoice = async (data: CreatePurchaseInvoice) => {
//   const response = await http.post<{
//     success: boolean;
//     inserted: number;
//   }>('/sale-invoice/import', data);

//   return response;
// };
