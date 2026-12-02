import type { Column } from '@tanstack/react-table';
import { ArrowUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

type SortableHeaderProps<TData, TValue> = {
  column: Column<TData, TValue>;
  title: string;
};

export function SortableHeader<TData, TValue>({
  column,
  title,
}: SortableHeaderProps<TData, TValue>) {
  return (
    <Button
      variant="ghost"
      onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
      className="px-1 hover:bg-transparent"
    >
      {title}
      <ArrowUpDown className="size-4" />
    </Button>
  );
}
