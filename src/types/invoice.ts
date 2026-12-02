/** Line item shared by sale and purchase invoices. */
export interface InvoiceItemDto {
  id: number;
  productCode: string;
  productName: string;
  materialGroup: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

/** Item row while editing: new rows get a client-side string id. */
export type InvoiceItemDraft = Omit<InvoiceItemDto, 'id'> & {
  id: number | string;
};

export type InvoiceItemPayload = Omit<InvoiceItemDto, 'id'> & { id?: number };

/** Body returned by invoice import / update endpoints. */
export interface InvoiceMutationResult {
  success?: boolean;
  message?: string;
  errors?: { rowIndex: number; messages: string[] }[];
}
