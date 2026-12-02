import type { ReactNode } from 'react';
import { SearchInput } from '@/components/common/search-input';

type ListToolbarProps = {
  /** Extra controls next to the search box (filters). */
  filters?: ReactNode;
  /** Buttons on the right (create, export...). */
  actions?: ReactNode;
};

export function ListToolbar({ filters, actions }: ListToolbarProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <SearchInput placeholder="Tìm kiếm" />
        {filters}
      </div>
      <div className="flex gap-2">{actions}</div>
    </div>
  );
}
