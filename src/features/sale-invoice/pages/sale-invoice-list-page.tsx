import { useState } from 'react';
import { DataTable } from '@/components/common/data-table';
import {
  InvoiceListToolbar,
  type DateRange,
} from '@/components/common/invoice-list-toolbar';
import { Loading } from '@/components/common/loading';
import { useSaleInvoicesQuery } from '../api/sale-invoice.queries';
import { CreateSaleInvoiceDialog } from '../components/create-sale-invoice-dialog';
import { saleInvoiceColumns } from '../components/sale-invoice-columns';

export default function SaleInvoiceListPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [dateRange, setDateRange] = useState<DateRange>({
    from: new Date(),
    to: new Date(),
  });
  const { data, isPending } = useSaleInvoicesQuery();

  if (isPending) return <Loading />;

  return (
    <div className="flex flex-col gap-4">
      <InvoiceListToolbar
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
        onCreate={() => setIsCreateOpen(true)}
      />
      <DataTable columns={saleInvoiceColumns} data={data?.results ?? []} />
      <CreateSaleInvoiceDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
      />
    </div>
  );
}
