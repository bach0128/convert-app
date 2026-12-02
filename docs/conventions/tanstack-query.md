# TanStack Query Conventions (v5)

## File layout per feature

```
features/sale-invoice/api/
  sale-invoice.api.ts    # plain axios functions, typed, no React
  sale-invoice.keys.ts   # query key factory
  sale-invoice.queries.ts# queryOptions + useXxxQuery / useXxxMutation hooks
```

## 1. API functions (no React)

```ts
// sale-invoice.api.ts
import { http } from '@/lib/http';
import type { PaginatedResponse } from '@/types/api';

export const saleInvoiceApi = {
  list: async (params?: SaleInvoiceListParams) =>
    (
      await http.get<PaginatedResponse<SaleInvoiceDto>>('/sale-invoice', {
        params,
      })
    ).data,
  detail: async (id: string) =>
    (await http.get<SaleInvoiceDto>(`/sale-invoice/${id}`)).data,
  update: async ({
    id,
    payload,
  }: {
    id: string;
    payload: UpdateSaleInvoicePayload;
  }) => (await http.patch(`/sale-invoice/${id}`, payload)).data,
};
```

- Always return `response.data`, never the raw axios response.
- Type the generic on `http.get<T>()`.

## 2. Query key factory

```ts
// sale-invoice.keys.ts
export const saleInvoiceKeys = {
  all: ['sale-invoice'] as const,
  lists: () => [...saleInvoiceKeys.all, 'list'] as const,
  list: (params?: SaleInvoiceListParams) =>
    [...saleInvoiceKeys.lists(), params ?? {}] as const,
  details: () => [...saleInvoiceKeys.all, 'detail'] as const,
  detail: (id: string) => [...saleInvoiceKeys.details(), id] as const,
};
```

Rules:

- **Every variable the `queryFn` uses must be in the key** (id, filters, page). A key that's missing the id makes different records share one cache entry.
- Keys are arrays of kebab-case strings and serializable objects. No spaces.
- Never write literal keys in components.

## 3. queryOptions and hooks

```ts
// sale-invoice.queries.ts
export const saleInvoiceQueries = {
  list: (params?: SaleInvoiceListParams) =>
    queryOptions({
      queryKey: saleInvoiceKeys.list(params),
      queryFn: () => saleInvoiceApi.list(params),
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: saleInvoiceKeys.detail(id),
      queryFn: () => saleInvoiceApi.detail(id),
      enabled: !!id,
    }),
};

export const useSaleInvoicesQuery = (params?: SaleInvoiceListParams) =>
  useQuery(saleInvoiceQueries.list(params));

export const useUpdateSaleInvoiceMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: saleInvoiceApi.update,
    meta: { successMessage: 'Cập nhật hóa đơn thành công' },
    onSuccess: (_data, { id }) => {
      queryClient.invalidateQueries({ queryKey: saleInvoiceKeys.lists() });
      queryClient.invalidateQueries({ queryKey: saleInvoiceKeys.detail(id) });
    },
  });
};
```

- `queryOptions()` lets the same definition be used with `useQuery`, `prefetchQuery`, `ensureQueryData` (router loaders), and `getQueryData`, all type-safe.
- Name hooks `useXxxQuery` / `useXxxMutation`.
- Use `enabled` for params that may be missing (`!!id`).
- Use `select` for transforms (e.g., mapping DTO → options) instead of transforming in the component.
- Lookup / reference data (units, groups, types) can use a longer `staleTime` (e.g., `30 * 60_000`).

## 4. Mutations

- Always use `useMutation`. Never `await api(); refetch();` in a component.
- After success, **invalidate** the affected keys (`lists()` and the specific `detail(id)`). Don't call `refetch()` manually.
- Toasts:
  - Errors are toasted globally by `MutationCache.onError` in `src/app/query-client.ts`. Opt out with `meta: { skipErrorToast: true }`.
  - Success toasts come from `meta.successMessage` (handled globally), or `onSuccess` at the call site when the UI needs it.
- Use `mutate(vars, { onSuccess })` at the call site for UI-only effects (close dialog, reset form, navigate).
- Read `isPending` for button loading states.

## 5. Components

```tsx
const { data, isPending, isError } = useSaleInvoiceQuery(id);
if (isPending) return <Loading />;
if (isError) return <ErrorState />;
```

- Use `isPending` for the first load and `isFetching` for background refreshes.
- Don't put query `data` into `useState`. Seed forms with RHF `values` (see forms.md).

## 6. Global QueryClient (`src/app/query-client.ts`)

- `retry: 1` for queries, `0` for mutations, `refetchOnWindowFocus: false`, `staleTime: 60_000`.
- No global `throwOnError: true` unless an error boundary exists for that route.
- `MutationCache({ onError, onSuccess })` handles the toasts described above.

## Anti-patterns

| Bad                                       | Good                                    |
| ----------------------------------------- | --------------------------------------- |
| `queryKey: ['sale-invoice']` for a detail | `saleInvoiceKeys.detail(id)`            |
| `queryKey: ['get me']`                    | `authKeys.me()`                         |
| `await updateX(); refetch();`             | `useUpdateXMutation()` + invalidate     |
| `useEffect(() => setUser(data), [data])`  | use `data` directly                     |
| `if (error) logout()` during render       | handle in the interceptor / `useEffect` |
| `queryFn: () => getX(id \|\| '')`         | `enabled: !!id` with `id` in the key    |
