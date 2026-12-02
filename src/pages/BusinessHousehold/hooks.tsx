import { StatusBadge } from '@/components/common/status-badge';
import { Button } from '@/components/ui/button';
import { ROUTE_PATH } from '@/constants/routes';
import type { BusinessHouseholdItem } from '@/types/dto/business-household';
import type { ColumnDef } from '@tanstack/react-table';
import { ArrowUpDown } from 'lucide-react';
import { Link } from 'react-router-dom';

export const useBusinessHousehold = () => {
  const columns: ColumnDef<BusinessHouseholdItem>[] = [
    {
      accessorKey: 'tax_code',
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          className="p-0 px-1 hover:bg-transparent cursor-pointer"
        >
          Mã số thuế
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: (table) => (
        <Link
          to={`${ROUTE_PATH.BUSINESS_HOUSEHOLD}/${table.row.original.id}`}
          className="font-medium text-left text-blue-600 underline"
        >
          {table.row.original.tax_code}
        </Link>
      ),
      size: 10,
    },
    {
      accessorKey: 'name',
      header: 'Tên hộ kinh doanh',
      cell: ({ row }) => <span>{row.getValue('name')}</span>,
      size: 33.33,
    },
    {
      accessorKey: 'industryGroup',
      header: 'Phân nhóm',
      cell: (table) => <span>{table.row.original.industryGroup.name}</span>,
      size: 20,
    },
    {
      accessorKey: 'bussinessType',
      header: 'Ngành nghề chính',
      cell: (table) => <span>{table.row.original.businessType.name}</span>,
      size: 20,
    },
    {
      accessorKey: 'status',
      header: 'Trạng thái',
      cell: (table) => {
        return <StatusBadge status={table.row.original.status.name} />;
      },
      size: 10,
    },
  ];

  return {
    columns,
  };
};
