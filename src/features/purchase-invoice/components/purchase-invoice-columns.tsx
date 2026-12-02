import type { ColumnDef } from '@tanstack/react-table';
import { Link } from 'react-router-dom';
import { ROUTE_PATH, buildPath } from '@/constants/routes';
import { formatCurrency, formatDate } from '@/lib/format';
import { getLineTotal } from '@/lib/invoice';
import type { PurchaseInvoiceDto } from '../types';

export const purchaseInvoiceColumns: ColumnDef<PurchaseInvoiceDto>[] = [
  {
    accessorKey: 'invoiceNumber',
    header: 'Số hóa đơn',
    size: 10,
    cell: ({ row }) => (
      <Link
        to={buildPath(ROUTE_PATH.COST_INVOICE, row.original.invoiceNumber)}
        className="font-medium text-blue-600 underline"
      >
        {row.original.invoiceNumber}
      </Link>
    ),
  },
  {
    accessorKey: 'createdAt',
    header: 'Ngày tạo hóa đơn',
    size: 20,
    cell: ({ row }) => formatDate(row.original.createdAt, 'dd-MM-yyyy'),
  },
  { accessorKey: 'sellerTaxCode', header: 'Mã số thuế', size: 20 },
  { accessorKey: 'sellerName', header: 'Tên người bán hàng', size: 10 },
  { accessorKey: 'sellerCompanyName', header: 'Tên đơn vị bán hàng', size: 10 },
  {
    id: 'total',
    header: 'Tổng tiền hàng',
    cell: ({ row }) =>
      row.original.items
        ? formatCurrency(
            row.original.items.reduce(
              (sum, item) => sum + getLineTotal(item),
              0
            )
          )
        : '',
  },
];
