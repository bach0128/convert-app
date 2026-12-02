import { http } from '@/lib/http';
import { assertInvoiceMutationSucceeded } from '@/lib/invoice';
import type { ApiResponse, PaginatedResponse } from '@/types/api';
import type { InvoiceMutationResult } from '@/types/invoice';
import type {
  CreatePurchaseInvoicePayload,
  PurchaseInvoiceDto,
  UpdatePurchaseInvoicePayload,
} from '../types';

const BASE = '/purchase-invoice';

export const purchaseInvoiceApi = {
  list: async (): Promise<PaginatedResponse<PurchaseInvoiceDto>> =>
    (await http.get<PaginatedResponse<PurchaseInvoiceDto>>(BASE)).data,

  /** `invoiceNumber` is the identifier used in the detail route. */
  detail: async (invoiceNumber: string): Promise<PurchaseInvoiceDto> =>
    (await http.get<PurchaseInvoiceDto>(`${BASE}/${invoiceNumber}`)).data,

  create: async (payload: CreatePurchaseInvoicePayload) => {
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
    payload: UpdatePurchaseInvoicePayload;
  }) => {
    const { data } = await http.patch<ApiResponse<InvoiceMutationResult>>(
      `${BASE}/${invoiceNumber}`,
      payload
    );
    return assertInvoiceMutationSucceeded(data.data);
  },
};
