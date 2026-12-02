---
name: reactjs
description: React 19 component, hook, page, and feature-folder conventions for convert-app. Use when creating or editing React components, pages, hooks, or layouts, when scaffolding a new feature under src/features, when splitting a large page, or when reviewing React code in this repo.
---

# React in convert-app

Full rules: `docs/conventions/react.md`. Folder layout: `STRUCTURE.md`.

## Checklist before writing code

1. Which feature does this belong to? Put it in `src/features/<feature>/`. Only move code to `components/common` / `lib` / `hooks` when two or more features use it.
2. Is it server data? Use a TanStack Query hook from `features/<f>/api/<f>.queries.ts` (see the `tanstack-query` skill).
3. Is it a form? Use react-hook-form + zod + shadcn `<Form>` (`docs/conventions/forms.md`).
4. Will the file go past ~200 lines? Split out columns, dialogs, forms, and sections.

## Scaffolding a feature

```
src/features/<name>/
  api/<name>.api.ts        # axios calls
  api/<name>.keys.ts       # query key factory
  api/<name>.queries.ts    # queryOptions + hooks
  components/              # <name>-columns.tsx, <name>-form.tsx, create-<name>-dialog.tsx
  pages/                   # <name>-list-page.tsx, <name>-detail-page.tsx (export default)
  schemas.ts  types.ts  index.ts
```

Then register the route in `src/app/router.tsx` with `lazy(() => import(...))` and add a path to `src/constants/routes.ts`.

## Page template

```tsx
// features/sale-invoice/pages/sale-invoice-list-page.tsx
import { useState } from 'react';
import { DataTable } from '@/components/common/data-table';
import { Loading } from '@/components/common/loading';
import { useSaleInvoicesQuery } from '../api/sale-invoice.queries';
import { saleInvoiceColumns } from '../components/sale-invoice-columns';
import { CreateSaleInvoiceDialog } from '../components/create-sale-invoice-dialog';

export default function SaleInvoiceListPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const { data, isPending } = useSaleInvoicesQuery();

  if (isPending) return <Loading />;

  return (
    <div className="flex flex-col gap-4">
      <PageToolbar onCreate={() => setIsCreateOpen(true)} />
      <DataTable columns={saleInvoiceColumns} data={data?.results ?? []} />
      <CreateSaleInvoiceDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
      />
    </div>
  );
}
```

## Component template

```tsx
type InvoiceSummaryProps = {
  total: number;
  className?: string;
};

export function InvoiceSummary({ total, className }: InvoiceSummaryProps) {
  return (
    <p className={cn('text-sm font-medium', className)}>
      {formatCurrency(total)}
    </p>
  );
}
```

## Table columns

Define them at module level (stable reference), typed `ColumnDef<TDto>[]`:

```tsx
export const saleInvoiceColumns: ColumnDef<SaleInvoiceDto>[] = [
  {
    accessorKey: 'invoiceNumber',
    header: 'Số hóa đơn',
    cell: ({ row }) => (
      <Link to={buildPath(ROUTE_PATH.SALE_INVOICE, row.original.id)}>
        {row.original.invoiceNumber}
      </Link>
    ),
  },
];
```

If columns need callbacks (delete, edit), use a factory: `getMaterialColumns({ onEdit, onDelete })`.

## Hard rules

- Named exports everywhere except pages (default export for `lazy`).
- Files are kebab-case, components are PascalCase, hooks are `useX`.
- Never `useEffect` + `setState` to mirror query data or seed forms.
- Never call navigate, logout, toast, or setState during render.
- No `useMemo`/`useCallback`/`memo` by default (the React Compiler is on).
- No commented-out code, no `console.log`, no `Math.random()` ids.
- UI strings are Vietnamese. Identifiers and comments are English.
- Finish with `yarn type-check && yarn lint`.
