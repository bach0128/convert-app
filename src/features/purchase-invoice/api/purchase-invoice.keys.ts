export const purchaseInvoiceKeys = {
  all: ['purchase-invoice'] as const,
  lists: () => [...purchaseInvoiceKeys.all, 'list'] as const,
  details: () => [...purchaseInvoiceKeys.all, 'detail'] as const,
  detail: (invoiceNumber: string) =>
    [...purchaseInvoiceKeys.details(), invoiceNumber] as const,
};
