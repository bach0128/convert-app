import type { ColumnDef } from '@tanstack/react-table';
import { Link } from 'react-router-dom';
import { SortableHeader } from '@/components/common/sortable-header';
import { StatusBadge } from '@/components/common/status-badge';
import { ROUTE_PATH, buildPath } from '@/constants/routes';
import type { BusinessHouseholdDto } from '../types';

export const businessHouseholdColumns: ColumnDef<BusinessHouseholdDto>[] = [
  {
    accessorKey: 'tax_code',
    header: ({ column }) => (
      <SortableHeader column={column} title="Mã số thuế" />
    ),
    cell: ({ row }) => (
      <Link
        to={buildPath(ROUTE_PATH.SINGLE_BUSINESS_HOUSEHOLD, row.original.id)}
        className="font-medium text-blue-600 underline"
      >
        {row.original.tax_code}
      </Link>
    ),
    size: 10,
  },
  { accessorKey: 'name', header: 'Tên hộ kinh doanh', size: 33 },
  {
    id: 'industryGroup',
    header: 'Phân nhóm',
    cell: ({ row }) => row.original.industryGroup.name,
    size: 20,
  },
  {
    id: 'businessType',
    header: 'Ngành nghề chính',
    cell: ({ row }) => row.original.businessType.name,
    size: 20,
  },
  {
    id: 'status',
    header: 'Trạng thái',
    cell: ({ row }) => <StatusBadge status={row.original.status.name} />,
    size: 10,
  },
];
