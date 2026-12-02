import type { ColumnDef } from '@tanstack/react-table';
import { Plus, Trash2 } from 'lucide-react';
import { EditableTable } from '@/components/common/editable-table';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/format';
import { createEmptyInvoiceItem, getLineTotal } from '@/lib/invoice';
import type { InvoiceItemDraft } from '@/types/invoice';

type InvoiceItemsEditorProps = {
  value: InvoiceItemDraft[];
  onChange: (items: InvoiceItemDraft[]) => void;
  readOnly?: boolean;
  error?: string;
};

const getColumns = ({
  readOnly,
  onRemove,
}: {
  readOnly: boolean;
  onRemove: (id: InvoiceItemDraft['id']) => void;
}): ColumnDef<InvoiceItemDraft>[] => [
  {
    accessorKey: 'productCode',
    header: 'Mã SP',
    size: 15,
    meta: { editable: true },
  },
  {
    accessorKey: 'productName',
    header: 'Tên SP',
    size: 25,
    meta: { editable: true },
  },
  {
    accessorKey: 'materialGroup',
    header: 'Nhóm vật tư',
    size: 15,
    meta: { editable: true },
  },
  {
    accessorKey: 'quantity',
    header: 'Số lượng',
    size: 10,
    meta: { editable: true },
  },
  {
    accessorKey: 'unitPrice',
    header: 'Đơn giá',
    size: 15,
    meta: { editable: true },
  },
  {
    id: 'totalPrice',
    header: 'Thành tiền',
    size: 15,
    cell: ({ row }) => formatCurrency(getLineTotal(row.original)),
  },
  ...(readOnly
    ? []
    : [
        {
          id: 'actions',
          header: '',
          size: 5,
          cell: ({ row }) => (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Xóa sản phẩm"
              onClick={() => onRemove(row.original.id)}
            >
              <Trash2 />
            </Button>
          ),
        } satisfies ColumnDef<InvoiceItemDraft>,
      ]),
];

/** Editable list of invoice line items (shared by sale & purchase invoices). */
export function InvoiceItemsEditor({
  value,
  onChange,
  readOnly = false,
  error,
}: InvoiceItemsEditorProps) {
  const columns = getColumns({
    readOnly,
    onRemove: (id) => onChange(value.filter((item) => item.id !== id)),
  });

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Danh sách sản phẩm</h2>
        {!readOnly && (
          <Button
            type="button"
            onClick={() => onChange([...value, createEmptyInvoiceItem()])}
          >
            <Plus /> Thêm sản phẩm
          </Button>
        )}
      </div>
      <EditableTable
        data={value}
        columns={columns}
        onChange={onChange}
        readOnly={readOnly}
      />
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
