import { z } from 'zod';
import { invoiceItemsSchema } from '@/lib/invoice';
import type { TextFieldConfig } from '@/components/common/form-text-fields';

export const saleInvoiceInfoSchema = z.object({
  taxCode: z.string().trim().min(1, 'Vui lòng điền mã số thuế đơn vị mua hàng'),
  customerName: z.string().trim().min(1, 'Vui lòng điền tên người mua hàng'),
  customerCompanyName: z
    .string()
    .trim()
    .min(1, 'Vui lòng điền tên đơn vị mua hàng'),
});

export const saleInvoiceEditSchema = saleInvoiceInfoSchema.extend({
  items: invoiceItemsSchema,
});

export type SaleInvoiceInfoFormValues = z.infer<typeof saleInvoiceInfoSchema>;
export type SaleInvoiceEditFormValues = z.infer<typeof saleInvoiceEditSchema>;

export const SALE_INVOICE_INFO_FIELDS = [
  { name: 'taxCode', label: 'Mã số thuế đơn vị mua hàng', required: true },
  { name: 'customerName', label: 'Tên người mua hàng', required: true },
  { name: 'customerCompanyName', label: 'Tên đơn vị mua hàng', required: true },
] as const satisfies readonly TextFieldConfig<SaleInvoiceInfoFormValues>[];
