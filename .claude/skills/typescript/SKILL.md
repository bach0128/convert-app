---
name: typescript
description: TypeScript strict-mode conventions for convert-app — DTO/payload naming, zod-inferred form types, typing axios responses and errors, as-const instead of enum, and banned patterns (any, non-null assertions, unsafe casts). Use when writing or reviewing any .ts/.tsx code, defining API types, or fixing type errors.
---

# TypeScript in convert-app

Full rules: `docs/conventions/typescript.md`. The tsconfig is strict, with `noUnusedLocals`, `noUnusedParameters`, and `verbatimModuleSyntax`.

## Types per feature (`features/<f>/types.ts`)

```ts
export interface SaleInvoiceDto {
  // what the API returns
  id: number;
  invoiceNumber: string;
  customerName: string;
  createdAt: string; // ISO string; format with date-fns at render time
  items: SaleInvoiceItemDto[];
}

export interface UpdateSaleInvoicePayload {
  // what we send
  customerName: string;
  customerCompanyName: string;
  taxCode: string;
  rows: SaleInvoiceItemPayload[]; // never ArrayLike<object>
}

export type SaleInvoiceListParams = {
  from?: string;
  to?: string;
  page?: number;
  limit?: number;
};
```

Shared envelopes live in `src/types/api.ts`: `ApiResponse<T>`, `PaginatedResponse<T>`.

## Form types come from zod

```ts
// features/<f>/schemas.ts
export const saleInvoiceSchema = z.object({
  taxCode: z.string().min(1, 'Vui lòng điền mã số thuế'),
  quantity: z.coerce.number().positive('Số lượng phải lớn hơn 0'),
});
export type SaleInvoiceFormValues = z.infer<typeof saleInvoiceSchema>;
```

Map between form values and payload with a small pure function (`toUpdatePayload(values, items)`). Don't spread unrelated objects.

## Constants instead of enum

```ts
export const STORAGE_KEY = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
} as const;
export type StorageKey = (typeof STORAGE_KEY)[keyof typeof STORAGE_KEY];
```

## Typing HTTP

```ts
const { data } = await http.get<PaginatedResponse<MaterialDto>>('/material'); // generic on the call
```

Errors:

```ts
import { isAxiosError } from 'axios';
try { ... } catch (error: unknown) {
  if (isAxiosError<{ message?: string }>(error)) error.response?.data?.message;
  toastNotification(getErrorMessage(error), 'error');
}
```

## Component typing

```tsx
type ConfirmDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children?: React.ReactNode;
  onConfirm: () => void;
};
```

- Use `React.ComponentProps<'input'>` / `React.ComponentProps<typeof Button>` to extend native or shadcn props.
- Make table components generic: `function DataTable<TData>({ columns, data }: DataTableProps<TData>)`.

## Banned

| Banned                              | Use instead                                               |
| ----------------------------------- | --------------------------------------------------------- |
| `any`                               | `unknown` + narrowing, or a precise type                  |
| `value!`                            | a guard (`if (!value) return`) or `enabled: !!value`      |
| `x as Foo` to silence errors        | fix the type, or use a type guard                         |
| `enum`                              | `as const` object + union                                 |
| `ArrayLike<object>`, `object`, `{}` | an explicit interface                                     |
| `// @ts-ignore`                     | `// @ts-expect-error <reason>`, and only as a last resort |
| duplicate interface for form values | `z.infer<typeof schema>`                                  |

Finish with `yarn type-check`.
