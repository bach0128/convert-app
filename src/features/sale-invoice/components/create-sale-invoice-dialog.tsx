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
import { useCreateSaleInvoiceMutation } from '../api/sale-invoice.queries';
import {
  SALE_INVOICE_INFO_FIELDS,
  saleInvoiceInfoSchema,
  type SaleInvoiceInfoFormValues,
} from '../schemas';

const FORM_ID = 'create-sale-invoice-form';

type CreateSaleInvoiceDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CreateSaleInvoiceDialog({
  open,
  onOpenChange,
}: CreateSaleInvoiceDialogProps) {
  const [rows, setRows] = useState<ExcelData[]>([]);
  const createInvoice = useCreateSaleInvoiceMutation();
  const form = useForm<SaleInvoiceInfoFormValues>({
    resolver: zodResolver(saleInvoiceInfoSchema),
    defaultValues: { taxCode: '', customerName: '', customerCompanyName: '' },
  });

  const close = () => {
    form.reset();
    setRows([]);
    onOpenChange(false);
  };

  const handleSubmit = (values: SaleInvoiceInfoFormValues) =>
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
            Nhập thông tin người mua và file danh sách sản phẩm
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
              fields={SALE_INVOICE_INFO_FIELDS}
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
