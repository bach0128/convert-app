import { z } from 'zod';
import type {
  InvoiceItemDraft,
  InvoiceItemPayload,
  InvoiceMutationResult,
} from '@/types/invoice';

export const invoiceItemSchema = z.object({
  id: z.union([z.number(), z.string()]),
  productCode: z.string().trim().min(1, 'Vui lòng nhập mã sản phẩm'),
  productName: z.string().trim().min(1, 'Vui lòng nhập tên sản phẩm'),
  materialGroup: z.string(),
  quantity: z.number().min(0, 'Số lượng không hợp lệ'),
  unitPrice: z.number().min(0, 'Đơn giá không hợp lệ'),
  totalPrice: z.number(),
});

export const invoiceItemsSchema = z.array(invoiceItemSchema);

export const createEmptyInvoiceItem = (): InvoiceItemDraft => ({
  id: crypto.randomUUID(),
  productCode: '',
  productName: '',
  materialGroup: '',
  quantity: 0,
  unitPrice: 0,
  totalPrice: 0,
});

export const getLineTotal = (
  item: Pick<InvoiceItemDraft, 'quantity' | 'unitPrice'>
) => item.quantity * item.unitPrice;

/** Drops client-only ids and recomputes totals before sending to the API. */
export const toInvoiceItemPayloads = (
  items: InvoiceItemDraft[]
): InvoiceItemPayload[] =>
  items.map(({ id, ...item }) => ({
    ...item,
    ...(typeof id === 'number' ? { id } : {}),
    totalPrice: getLineTotal(item),
  }));

/** The API may answer 2xx with `success: false`; surface that as an error. */
export const assertInvoiceMutationSucceeded = (
  result: InvoiceMutationResult | undefined
): InvoiceMutationResult | undefined => {
  if (result?.success === false) {
    const firstError = result.errors?.[0]?.messages?.[0];
    throw new Error(firstError ?? result.message ?? 'Lưu hóa đơn thất bại');
  }
  return result;
};

/** Message for the items field: the array-level error, or a generic one when a row is invalid. */
export const getInvoiceItemsError = (fieldState: {
  invalid: boolean;
  error?: { message?: string };
}): string | undefined =>
  fieldState.error?.message ??
  (fieldState.invalid
    ? 'Vui lòng nhập đầy đủ mã và tên cho mọi sản phẩm'
    : undefined);
