import type { ColumnDef } from '@tanstack/react-table';
import { RowActions } from '@/components/common/row-actions';
import { SortableHeader } from '@/components/common/sortable-header';
import { StatusBadge } from '@/components/common/status-badge';
import type { MaterialDto } from '../types';

type MaterialColumnActions = {
  onEdit: (material: MaterialDto) => void;
  onDelete: (material: MaterialDto) => void;
};

export const getMaterialColumns = ({
  onEdit,
  onDelete,
}: MaterialColumnActions): ColumnDef<MaterialDto>[] => [
  {
    accessorKey: 'id',
    header: ({ column }) => <SortableHeader column={column} title="Mã" />,
    size: 8,
  },
  {
    accessorKey: 'name',
    header: ({ column }) => (
      <SortableHeader column={column} title="Tên hàng hóa và dịch vụ" />
    ),
    size: 17,
  },
  {
    id: 'unit',
    header: 'ĐVT',
    cell: ({ row }) => row.original.unit.name,
    size: 17,
  },
  {
    id: 'group',
    header: 'Nhóm HH&DV',
    cell: ({ row }) => row.original.group.name,
    size: 17,
  },
  {
    id: 'status',
    header: 'Trạng thái hoạt động',
    cell: ({ row }) => (
      <StatusBadge
        status={row.original.status.name}
        wrapperClass="w-full max-w-[200px]"
      />
    ),
    size: 17,
  },
  {
    id: 'actions',
    header: 'Tác vụ',
    cell: ({ row }) => (
      <RowActions
        onEdit={() => onEdit(row.original)}
        onDelete={() => onDelete(row.original)}
      />
    ),
    size: 17,
  },
];
