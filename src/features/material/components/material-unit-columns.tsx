import type { ColumnDef } from '@tanstack/react-table';
import { RowActions } from '@/components/common/row-actions';
import { SortableHeader } from '@/components/common/sortable-header';
import { StatusBadge } from '@/components/common/status-badge';
import { formatDate } from '@/lib/format';
import type { MaterialUnitDto } from '../types';

type MaterialUnitColumnActions = {
  onEdit: (unit: MaterialUnitDto) => void;
  onDelete: (unit: MaterialUnitDto) => void;
};

export const getMaterialUnitColumns = ({
  onEdit,
  onDelete,
}: MaterialUnitColumnActions): ColumnDef<MaterialUnitDto>[] => [
  {
    accessorKey: 'id',
    header: ({ column }) => <SortableHeader column={column} title="Mã ĐVT" />,
    size: 17,
  },
  {
    accessorKey: 'name',
    header: ({ column }) => (
      <SortableHeader column={column} title="Tên đơn vị tính" />
    ),
    size: 33,
  },
  {
    accessorKey: 'createdAt',
    header: 'Ngày khởi tạo',
    cell: ({ row }) => formatDate(row.original.createdAt),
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
