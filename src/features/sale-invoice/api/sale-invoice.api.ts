import { http } from '@/lib/http';
import { assertInvoiceMutationSucceeded } from '@/lib/invoice';
import type { ApiResponse, PaginatedResponse } from '@/types/api';
import type { InvoiceMutationResult } from '@/types/invoice';
import type {
  CreateSaleInvoicePayload,
  SaleInvoiceDto,
  UpdateSaleInvoicePayload,
} from '../types';

const BASE = '/sale-invoice';

export const saleInvoiceApi = {
  list: async (): Promise<PaginatedResponse<SaleInvoiceDto>> =>
    (await http.get<PaginatedResponse<SaleInvoiceDto>>(BASE)).data,

  /** `invoiceNumber` is the identifier used in the detail route. */
  detail: async (invoiceNumber: string): Promise<SaleInvoiceDto> =>
    (await http.get<SaleInvoiceDto>(`${BASE}/${invoiceNumber}`)).data,

  create: async (payload: CreateSaleInvoicePayload) => {
    const { data } = await http.post<ApiResponse<InvoiceMutationResult>>(
      `${BASE}/import`,
      payload
    );
    return assertInvoiceMutationSucceeded(data.data);
  },

  update: async ({
    invoiceNumber,
    payload,
  }: {
    invoiceNumber: string;
    payload: UpdateSaleInvoicePayload;
  }) => {
    const { data } = await http.patch<ApiResponse<InvoiceMutationResult>>(
      `${BASE}/${invoiceNumber}`,
      payload
    );
    return assertInvoiceMutationSucceeded(data.data);
  },
};
