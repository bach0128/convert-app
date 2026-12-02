import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { ExcelUploader } from '@/components/common/excel-uploader';
import { FormTextFields } from '@/components/common/form-text-fields';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Form } from '@/components/ui/form';
import type { ExcelData } from '@/types/excel';
import { useCreatePurchaseInvoiceMutation } from '../api/purchase-invoice.queries';
import {
  PURCHASE_INVOICE_INFO_FIELDS,
  purchaseInvoiceInfoSchema,
  type PurchaseInvoiceInfoFormValues,
} from '../schemas';

const FORM_ID = 'create-purchase-invoice-form';

type CreatePurchaseInvoiceDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CreatePurchaseInvoiceDialog({
  open,
  onOpenChange,
}: CreatePurchaseInvoiceDialogProps) {
  const [rows, setRows] = useState<ExcelData[]>([]);
  const createInvoice = useCreatePurchaseInvoiceMutation();
  const form = useForm<PurchaseInvoiceInfoFormValues>({
    resolver: zodResolver(purchaseInvoiceInfoSchema),
    defaultValues: { taxCode: '', sellerName: '', sellerCompanyName: '' },
  });

  const close = () => {
    form.reset();
    setRows([]);
    onOpenChange(false);
  };

  const handleSubmit = (values: PurchaseInvoiceInfoFormValues) =>
    createInvoice.mutate({ ...values, rows }, { onSuccess: close });

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => (next ? onOpenChange(true) : close())}
    >
      <DialogContent className="lg:min-w-[800px]">
        <DialogHeader>
          <DialogTitle>Thông tin hóa đơn</DialogTitle>
          <DialogDescription className="sr-only">
            Nhập thông tin người bán và file danh sách sản phẩm
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form
            id={FORM_ID}
            onSubmit={form.handleSubmit(handleSubmit)}
            className="flex flex-col gap-4"
          >
            <FormTextFields
              control={form.control}
              fields={PURCHASE_INVOICE_INFO_FIELDS}
              className="sm:grid-cols-2"
            />
            <ExcelUploader onChange={setRows} />
          </form>
        </Form>

        <DialogFooter>
          <Button variant="outline" onClick={close}>
            Hủy
          </Button>
          <Button
            type="submit"
            form={FORM_ID}
            disabled={createInvoice.isPending}
          >
            Lưu
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
