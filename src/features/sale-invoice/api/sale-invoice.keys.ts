export const saleInvoiceKeys = {
  all: ['sale-invoice'] as const,
  lists: () => [...saleInvoiceKeys.all, 'list'] as const,
  details: () => [...saleInvoiceKeys.all, 'detail'] as const,
  detail: (invoiceNumber: string) =>
    [...saleInvoiceKeys.details(), invoiceNumber] as const,
};
