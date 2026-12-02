import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

type EditableTableProps<TData extends { id: string | number }> = {
  data: TData[];
  columns: ColumnDef<TData>[];
  /** Called with the full updated array whenever an editable cell changes. */
  onChange: (data: TData[]) => void;
  /** Disable all editable cells (read-only mode). */
  readOnly?: boolean;
};

/**
 * Controlled table: columns with `meta: { editable: true }` render an input.
 * Numeric source values stay numeric after editing.
 */
export function EditableTable<TData extends { id: string | number }>({
  data,
  columns,
  onChange,
  readOnly = false,
}: EditableTableProps<TData>) {
  const table = useReactTable({
    data,
    columns,
    getRowId: (row) => String(row.id),
    getCoreRowModel: getCoreRowModel(),
  });

  const updateCell = (rowIndex: number, columnId: string, raw: string) => {
    onChange(
      data.map((row, index) => {
        if (index !== rowIndex) return row;
        const previous = (row as Record<string, unknown>)[columnId];
        const value = typeof previous === 'number' ? Number(raw) || 0 : raw;
        return { ...row, [columnId]: value };
      })
    );
  };

  return (
    <div className="max-w-full rounded-md border">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  style={{ width: `${header.column.getSize()}%` }}
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow key={row.id}>
              {row.getVisibleCells().map((cell) => {
                const isEditable = cell.column.columnDef.meta?.editable;
                const value = cell.getValue();
                return (
                  <TableCell
                    key={cell.id}
                    style={{ width: `${cell.column.getSize()}%` }}
                  >
                    {isEditable ? (
                      <Input
                        aria-label={cell.column.id}
                        inputMode={
                          typeof value === 'number' ? 'decimal' : 'text'
                        }
                        value={String(value ?? '')}
                        readOnly={readOnly}
                        onChange={(e) =>
                          updateCell(row.index, cell.column.id, e.target.value)
                        }
                        className="h-8"
                      />
                    ) : (
                      flexRender(cell.column.columnDef.cell, cell.getContext())
                    )}
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
