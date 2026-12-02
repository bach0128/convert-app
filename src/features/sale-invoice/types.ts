import type { InvoiceItemDto, InvoiceItemPayload } from '@/types/invoice';
import type { ExcelData } from '@/types/excel';

export interface SaleInvoiceDto {
  id: number;
  invoiceNumber: string;
  customerName: string;
  customerCompanyName: string;
  customerTaxCode: string;
  userId: number;
  createdAt: string;
  items: InvoiceItemDto[];
}

type SaleInvoiceInfo = {
  taxCode: string;
  customerName: string;
  customerCompanyName: string;
};

export type CreateSaleInvoicePayload = SaleInvoiceInfo & { rows: ExcelData[] };

export type UpdateSaleInvoicePayload = SaleInvoiceInfo & {
  rows: InvoiceItemPayload[];
};
