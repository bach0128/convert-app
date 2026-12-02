import { useState } from 'react';
import type { RowSelectionState } from '@tanstack/react-table';
import { subMonths } from 'date-fns';
import { DataTable } from '@/components/common/data-table';
import {
  InvoiceListToolbar,
  type DateRange,
} from '@/components/common/invoice-list-toolbar';
import { Loading } from '@/components/common/loading';
import { usePurchaseInvoicesQuery } from '../api/purchase-invoice.queries';
import { CreatePurchaseInvoiceDialog } from '../components/create-purchase-invoice-dialog';
import { purchaseInvoiceColumns } from '../components/purchase-invoice-columns';

export default function PurchaseInvoiceListPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [dateRange, setDateRange] = useState<DateRange>(() => ({
    from: subMonths(new Date(), 1),
    to: new Date(),
  }));
  const { data, isPending } = usePurchaseInvoicesQuery();

  if (isPending) return <Loading />;

  return (
    <div className="flex flex-col gap-4">
      <InvoiceListToolbar
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
        onCreate={() => setIsCreateOpen(true)}
        isDeleteDisabled={Object.keys(rowSelection).length === 0}
      />
      <DataTable
        columns={purchaseInvoiceColumns}
        data={data?.results ?? []}
        rowSelection={rowSelection}
        onRowSelectionChange={setRowSelection}
      />
      <CreatePurchaseInvoiceDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
      />
    </div>
  );
}
