import type { InvoiceItemDto, InvoiceItemPayload } from '@/types/invoice';
import type { ExcelData } from '@/types/excel';

export interface PurchaseInvoiceDto {
  id: number;
  invoiceNumber: string;
  sellerName: string;
  sellerTaxCode: string;
  sellerCompanyName: string;
  userId: number;
  createdAt: string;
  items?: InvoiceItemDto[];
}

type PurchaseInvoiceInfo = {
  taxCode: string;
  sellerName: string;
  sellerCompanyName: string;
};

export type CreatePurchaseInvoicePayload = PurchaseInvoiceInfo & {
  rows: ExcelData[];
};

export type UpdatePurchaseInvoicePayload = PurchaseInvoiceInfo & {
  rows: InvoiceItemPayload[];
};
