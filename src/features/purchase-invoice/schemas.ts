import { z } from 'zod';
import { invoiceItemsSchema } from '@/lib/invoice';
import type { TextFieldConfig } from '@/components/common/form-text-fields';

export const purchaseInvoiceInfoSchema = z.object({
  taxCode: z.string().trim().min(1, 'Vui lòng điền mã số thuế đơn vị bán hàng'),
  sellerName: z.string().trim().min(1, 'Vui lòng điền tên người bán hàng'),
  sellerCompanyName: z
    .string()
    .trim()
    .min(1, 'Vui lòng điền tên đơn vị bán hàng'),
});

export const purchaseInvoiceEditSchema = purchaseInvoiceInfoSchema.extend({
  items: invoiceItemsSchema,
});

export type PurchaseInvoiceInfoFormValues = z.infer<
  typeof purchaseInvoiceInfoSchema
>;
export type PurchaseInvoiceEditFormValues = z.infer<
  typeof purchaseInvoiceEditSchema
>;

export const PURCHASE_INVOICE_INFO_FIELDS = [
  { name: 'taxCode', label: 'Mã số thuế đơn vị bán hàng', required: true },
  { name: 'sellerName', label: 'Tên người bán hàng', required: true },
  { name: 'sellerCompanyName', label: 'Tên đơn vị bán hàng', required: true },
] as const satisfies readonly TextFieldConfig<PurchaseInvoiceInfoFormValues>[];
