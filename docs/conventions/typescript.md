# TypeScript Conventions

## Compiler

- `strict: true`, `noUnusedLocals`, `noUnusedParameters`, and `verbatimModuleSyntax` are on. Don't relax them.
- Use `import type { X }` for type-only imports.

## Rules

- **No `any`.** Use `unknown` and narrow it. If a library forces `any`, isolate it in one place.
- No non-null assertions (`!`) except the single `document.getElementById('root')!` in `main.tsx`.
- No `as` casts to silence errors. Only cast when narrowing something TS can't infer (e.g., `as const`).
- No TS `enum`. Use `as const` objects plus a derived union type:
  ```ts
  export const INVOICE_STATUS = { DRAFT: 'draft', ISSUED: 'issued' } as const;
  export type InvoiceStatus =
    (typeof INVOICE_STATUS)[keyof typeof INVOICE_STATUS];
  ```
- `type` for props, unions, and inferred types. `interface` is fine for DTO object shapes. Be consistent within a file.
- Write explicit return types on exported API functions and shared utilities. Let TS infer them inside components.

## Naming

| Kind         | Pattern                                | Example                    |
| ------------ | -------------------------------------- | -------------------------- |
| Response DTO | `XxxDto`                               | `SaleInvoiceDto`           |
| Request body | `CreateXxxPayload`, `UpdateXxxPayload` | `UpdateSaleInvoicePayload` |
| Query params | `XxxListParams`                        | `MaterialListParams`       |
| Form values  | `XxxFormValues` (from zod)             | `SaleInvoiceFormValues`    |
| Props        | `XxxProps`                             | `ConfirmDialogProps`       |

## Where types live

- Feature-specific: `features/<f>/types.ts`.
- Shared API envelopes: `src/types/api.ts` (`ApiResponse<T>`, `PaginatedResponse<T>`).
- Ambient / module augmentation: `src/types/*.d.ts` (e.g., the TanStack Table `ColumnMeta`).

## Zod

- Each feature's schemas go in `features/<f>/schemas.ts`.
- Derive form types: `export type SaleInvoiceFormValues = z.infer<typeof saleInvoiceSchema>;` Don't write a duplicate interface.
- Validation messages are Vietnamese.

## Errors

- Treat `catch (e)` values as `unknown`. Use `getErrorMessage(e)` from `@/lib/error`.
- Type axios errors with `isAxiosError(e)` from axios when you need fields from the response.
