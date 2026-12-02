import type { ColumnDef } from '@tanstack/react-table';
import { RowActions } from '@/components/common/row-actions';
import { SortableHeader } from '@/components/common/sortable-header';
import { StatusBadge } from '@/components/common/status-badge';
import type { MaterialGroupDto } from '../types';

export const getMaterialGroupColumns = ({
  onView,
}: {
  onView: (group: MaterialGroupDto) => void;
}): ColumnDef<MaterialGroupDto>[] => [
  {
    accessorKey: 'id',
    header: ({ column }) => <SortableHeader column={column} title="Mã" />,
    size: 8,
  },
  {
    accessorKey: 'name',
    header: ({ column }) => (
      <SortableHeader column={column} title="Tên nhóm hàng hóa và dịch vụ" />
    ),
    size: 17,
  },
  { accessorKey: 'type', header: 'Loại ngành nghề', size: 40 },
  { accessorKey: 'vat_rate', header: 'Tỷ lệ thuế GTGT', size: 8 },
  { accessorKey: 'pit_rate', header: 'Tỷ lệ thuế TNCN', size: 8 },
  {
    id: 'status',
    header: 'Trạng thái hoạt động',
    cell: ({ row }) => (
      <StatusBadge
        status={row.original.status.name}
        wrapperClass="w-full max-w-[200px]"
      />
    ),
    size: 12,
  },
  {
    id: 'actions',
    header: 'Tác vụ',
    cell: ({ row }) => <RowActions onView={() => onView(row.original)} />,
    size: 7,
  },
];
