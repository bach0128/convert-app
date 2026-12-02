---
name: tanstack-query
description: TanStack Query v5 conventions for convert-app — query key factories, queryOptions, useQuery/useMutation hooks, cache invalidation, and global error/success toasts. Use whenever fetching, creating, updating, or deleting server data, adding an API endpoint, writing a data hook, or fixing stale/incorrect cached data.
---

# TanStack Query in convert-app

Full rules: `docs/conventions/tanstack-query.md`. HTTP client: `http` from `@/lib/http`. Global client: `src/app/query-client.ts`.

## Add a new endpoint: 3 files per feature

**1. `api/<f>.api.ts`** (plain async functions, no React)

```ts
import { http } from '@/lib/http';
import type { PaginatedResponse } from '@/types/api';
import type {
  MaterialDto,
  CreateMaterialPayload,
  UpdateMaterialPayload,
  MaterialListParams,
} from '../types';

export const materialApi = {
  list: async (params?: MaterialListParams) =>
    (await http.get<PaginatedResponse<MaterialDto>>('/material', { params }))
      .data,
  create: async (payload: CreateMaterialPayload) =>
    (await http.post<MaterialDto>('/material', payload)).data,
  update: async ({
    id,
    payload,
  }: {
    id: number;
    payload: UpdateMaterialPayload;
  }) => (await http.patch<MaterialDto>(`/material/${id}`, payload)).data,
  remove: async (id: number) => {
    await http.delete(`/material/${id}`);
  },
};
```

**2. `api/<f>.keys.ts`**

```ts
export const materialKeys = {
  all: ['material'] as const,
  lists: () => [...materialKeys.all, 'list'] as const,
  list: (params?: MaterialListParams) =>
    [...materialKeys.lists(), params ?? {}] as const,
  details: () => [...materialKeys.all, 'detail'] as const,
  detail: (id: number | string) =>
    [...materialKeys.details(), String(id)] as const,
};
```

**3. `api/<f>.queries.ts`**

```ts
import {
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

export const materialQueries = {
  list: (params?: MaterialListParams) =>
    queryOptions({
      queryKey: materialKeys.list(params),
      queryFn: () => materialApi.list(params),
    }),
};

export const useMaterialsQuery = (params?: MaterialListParams) =>
  useQuery(materialQueries.list(params));

export const useCreateMaterialMutation = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: materialApi.create,
    meta: { successMessage: 'Thêm vật tư thành công' },
    onSuccess: () => qc.invalidateQueries({ queryKey: materialKeys.lists() }),
  });
};
```

## Using it in components

```tsx
const { data, isPending } = useMaterialsQuery({ isActive: true });
const createMaterial = useCreateMaterialMutation();

const handleSubmit = (values: MaterialFormValues) =>
  createMaterial.mutate(toCreatePayload(values), {
    onSuccess: () => {
      form.reset();
      onOpenChange(false);
    },
  });

<Button disabled={createMaterial.isPending}>Lưu</Button>;
```

## Rules

- Every variable the `queryFn` reads (id, filters, page, search) **must** be in the query key.
- Keys only come from factories. No literal arrays in components.
- `enabled: !!id` when a param can be undefined. Never `id || ''`.
- Mutations invalidate `lists()` and the touched `detail(id)` in `onSuccess`. Never call `refetch()` by hand.
- Errors are toasted globally by the `MutationCache`. Skip it with `meta: { skipErrorToast: true }`.
- Success toast: `meta: { successMessage }` (handled globally), or a call-site `onSuccess`.
- UI side effects (close dialog, reset form, navigate) go in the call-site `mutate(vars, { onSuccess })`.
- Use `select` to transform data, e.g. building select options:
  `useQuery({ ...materialUnitQueries.list(), select: (d) => d.results.map(u => ({ value: String(u.id), label: u.name })) })`.
- Lookup data (units, groups, industry types) gets `staleTime: 30 * 60_000`.
- Never mirror `data` into `useState`. Seed forms with RHF `values`.
- `isPending` for the first load, `isFetching` for background refreshes.

## Anti-patterns found in this repo (and the fix)

```ts
// BAD: key has no id, so every invoice shares one cache entry
useQuery({
  queryKey: ['sale-invoice'],
  queryFn: () => getSaleInvoice(id || ''),
});
// GOOD
useQuery(saleInvoiceQueries.detail(id));

// BAD
await updateSaleInvoice(id, values);
refetch();
// GOOD
updateMutation.mutate({ id, payload });

// BAD: side effect during render
if (errorGetMe) logout();
// GOOD: the http interceptor handles 401 → clear tokens → redirect
```
