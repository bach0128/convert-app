import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { ChevronLeft, Edit } from 'lucide-react';
import { Controller, useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { FormTextFields } from '@/components/common/form-text-fields';
import { InvoiceItemsEditor } from '@/components/common/invoice-items-editor';
import { Loading } from '@/components/common/loading';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { getInvoiceItemsError, toInvoiceItemPayloads } from '@/lib/invoice';
import {
  usePurchaseInvoiceQuery,
  useUpdatePurchaseInvoiceMutation,
} from '../api/purchase-invoice.queries';
import {
  PURCHASE_INVOICE_INFO_FIELDS,
  purchaseInvoiceEditSchema,
  type PurchaseInvoiceEditFormValues,
} from '../schemas';
import type { PurchaseInvoiceDto } from '../types';

const toFormValues = (invoice?: PurchaseInvoiceDto) =>
  invoice && {
    taxCode: invoice.sellerTaxCode ?? '',
    sellerName: invoice.sellerName ?? '',
    sellerCompanyName: invoice.sellerCompanyName ?? '',
    items: invoice.items ?? [],
  };

export default function PurchaseInvoiceDetailPage() {
  const { id: invoiceNumber = '' } = useParams();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  const { data: invoice, isPending } = usePurchaseInvoiceQuery(invoiceNumber);
  const updateInvoice = useUpdatePurchaseInvoiceMutation();

  const form = useForm<PurchaseInvoiceEditFormValues>({
    resolver: zodResolver(purchaseInvoiceEditSchema),
    defaultValues: {
      taxCode: '',
      sellerName: '',
      sellerCompanyName: '',
      items: [],
    },
    // Keeps the form in sync with server data (initial load + after save).
    values: toFormValues(invoice),
  });

  const handleCancel = () => {
    form.reset();
    setIsEditing(false);
  };

  const handleSubmit = ({ items, ...info }: PurchaseInvoiceEditFormValues) =>
    updateInvoice.mutate(
      {
        invoiceNumber,
        payload: { ...info, rows: toInvoiceItemPayloads(items) },
      },
      { onSuccess: () => setIsEditing(false) }
    );

  if (isPending) return <Loading />;

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="flex flex-col gap-6"
      >
        <div className="flex items-center gap-2">
          <Button type="button" variant="outline" onClick={() => navigate(-1)}>
            <ChevronLeft /> Quay lại
          </Button>
          <Button
            type="button"
            variant={isEditing ? 'default' : 'outline'}
            onClick={() => (isEditing ? handleCancel() : setIsEditing(true))}
          >
            <Edit /> Chỉnh sửa
          </Button>
        </div>

        <FormTextFields
          control={form.control}
          fields={PURCHASE_INVOICE_INFO_FIELDS}
          readOnly={!isEditing}
        />

        <Controller
          control={form.control}
          name="items"
          render={({ field, fieldState }) => (
            <InvoiceItemsEditor
              value={field.value}
              onChange={field.onChange}
              readOnly={!isEditing}
              error={getInvoiceItemsError(fieldState)}
            />
          )}
        />

        {isEditing && (
          <div className="flex items-center justify-end gap-2">
            <Button type="button" variant="outline" onClick={handleCancel}>
              Hủy
            </Button>
            <Button type="submit" disabled={updateInvoice.isPending}>
              Lưu
            </Button>
          </div>
        )}
      </form>
    </Form>
  );
}
