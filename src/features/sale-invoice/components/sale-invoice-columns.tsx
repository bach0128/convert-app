import type { ColumnDef } from '@tanstack/react-table';
import { Link } from 'react-router-dom';
import { ROUTE_PATH, buildPath } from '@/constants/routes';
import { formatDate } from '@/lib/format';
import type { SaleInvoiceDto } from '../types';

export const saleInvoiceColumns: ColumnDef<SaleInvoiceDto>[] = [
  {
    accessorKey: 'invoiceNumber',
    header: 'Số hóa đơn',
    size: 10,
    cell: ({ row }) => (
      <Link
        to={buildPath(ROUTE_PATH.SALE_INVOICE, row.original.invoiceNumber)}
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
  { accessorKey: 'customerTaxCode', header: 'Mã số thuế', size: 20 },
  { accessorKey: 'customerName', header: 'Tên người mua hàng', size: 10 },
  {
    accessorKey: 'customerCompanyName',
    header: 'Tên đơn vị mua hàng',
    size: 10,
  },
];
