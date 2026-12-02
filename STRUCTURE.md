# Project Structure

Feature-based layout. Code is grouped by **business domain** (feature), and only code that's truly shared lives at the top level.

```
src/
├── main.tsx                     # entry: createRoot + <App />
├── index.css                    # Tailwind v4 + shadcn theme tokens
├── vite-env.d.ts
│
├── app/                         # app-wide wiring (no business logic)
│   ├── app.tsx                  # providers: QueryClientProvider, Toaster, Router
│   ├── router.tsx               # route tree, lazy-loaded pages, guards
│   └── query-client.ts          # QueryClient + global Query/Mutation cache handlers
│
├── components/
│   ├── ui/                      # shadcn primitives (generated; `npx shadcn@latest add x`)
│   └── common/                  # shared app components built on ui/
│       ├── data-table.tsx       # TanStack Table wrapper (read-only)
│       ├── editable-table.tsx   # TanStack Table wrapper with editable cells
│       ├── confirm-dialog.tsx
│       ├── date-picker.tsx
│       ├── excel-uploader.tsx
│       ├── loading.tsx
│       ├── search-input.tsx
│       ├── status-badge.tsx
│       └── table-pagination.tsx
│
├── features/
│   ├── auth/
│   │   ├── api/                 # auth.api.ts, auth.keys.ts, auth.queries.ts
│   │   ├── components/          # auth-guard.tsx, guest-guard.tsx, ...
│   │   ├── pages/               # signin-page.tsx, signup-page.tsx, reset-password-page.tsx, ...
│   │   ├── schemas.ts           # zod schemas + inferred form types
│   │   ├── types.ts             # DTOs / payloads
│   │   └── index.ts             # public API of the feature
│   ├── sale-invoice/            # Doanh thu (formerly pages/RevenueM)
│   │   ├── api/
│   │   ├── components/          # sale-invoice-columns.tsx, create-sale-invoice-dialog.tsx, ...
│   │   ├── pages/               # sale-invoice-list-page.tsx, sale-invoice-detail-page.tsx
│   │   ├── schemas.ts
│   │   ├── types.ts
│   │   └── index.ts
│   ├── purchase-invoice/        # Chi phí (formerly pages/CostM)
│   ├── material/                # Hàng hóa: material, material-group, material-unit
│   ├── business-household/      # Hộ kinh doanh
│   ├── tax-declaration/
│   ├── report/
│   └── home/
│
├── layouts/
│   ├── main-layout.tsx          # authenticated shell (sidebar + header + <Outlet/>)
│   ├── auth-layout.tsx          # public shell for signin/signup pages
│   ├── header.tsx
│   └── app-sidebar.tsx
│
├── pages/
│   └── not-found-page.tsx       # pages that belong to no feature
│
├── lib/                         # framework-agnostic helpers (no React components)
│   ├── http.ts                  # axios instance + auth/refresh interceptors
│   ├── storage.ts               # token / remember-me helpers
│   ├── error.ts                 # getErrorMessage
│   ├── toast.ts                 # toastNotification wrapper over sonner
│   ├── format.ts                # date / currency formatters
│   └── utils.ts                 # cn()
│
├── hooks/                       # generic, feature-agnostic hooks
│   ├── use-mobile.ts
│   └── use-breakpoint.ts
│
├── constants/
│   ├── routes.ts                # ROUTE_PATH
│   ├── storage-keys.ts          # STORAGE_KEY
│   ├── nav.ts                   # sidebar menu config
│   └── status.ts
│
├── types/
│   ├── api.ts                   # ApiResponse<T>, PaginatedResponse<T>
│   ├── nav.ts
│   └── tanstack-table.d.ts      # ColumnMeta augmentation
│
└── assets/
    ├── icons/                   # svg (imported via vite-plugin-svgr)
    └── images/
```

## Inside a feature

| Path                 | Contains                                             | Must not contain                                    |
| -------------------- | ---------------------------------------------------- | --------------------------------------------------- |
| `api/<f>.api.ts`     | typed axios calls returning `response.data`          | React, hooks                                        |
| `api/<f>.keys.ts`    | query key factory                                    | anything else                                       |
| `api/<f>.queries.ts` | `queryOptions`, `useXxxQuery`, `useXxxMutation`      | JSX                                                 |
| `components/`        | feature UI: columns, dialogs, forms, sections        | direct axios calls                                  |
| `pages/`             | route components, `export default`, thin composition | large JSX blocks, API calls                         |
| `schemas.ts`         | zod schemas + `z.infer` types                        |                                                     |
| `types.ts`           | DTOs, payloads, params                               |                                                     |
| `index.ts`           | re-exports other features may use                    | page components (the router imports pages directly) |

Small features (`report`, `home`) may only have `pages/`. Add the other folders when they're needed.

## Dependency rules

```
app  ──▶  layouts, features, components, lib, constants, types
features/<f>  ──▶  components, lib, constants, types, hooks, other features' index.ts
components/common  ──▶  components/ui, lib, types
components/ui  ──▶  lib/utils only
lib  ──▶  constants, types   (never features or components)
```

- A feature **never** imports another feature's internals (`@/features/x/components/...`). Import from `@/features/x`.
- If two features need the same thing, move it to `components/common`, `lib`, or `hooks`.
- `components/ui` stays as generated by shadcn. Put customizations in `components/common`.
- Nothing imports from `app/` except `main.tsx`.

## Adding a new feature (checklist)

1. `src/features/<name>/` with `types.ts`, `schemas.ts`, `api/` (api, keys, queries).
2. Components in `components/`, pages in `pages/` (default export).
3. Add the route path to `src/constants/routes.ts` and a lazy route to `src/app/router.tsx`.
4. Add a menu entry to `src/constants/nav.ts` if the feature needs one.
5. `yarn type-check && yarn lint`.

## Mapping from the old structure

| Old                                                                          | New                                     |
| ---------------------------------------------------------------------------- | --------------------------------------- |
| `src/App.tsx`, `src/routes/`                                                 | `src/app/app.tsx`, `src/app/router.tsx` |
| `src/api/axios.ts`                                                           | `src/lib/http.ts`                       |
| `src/api/<x>.ts`                                                             | `src/features/<x>/api/<x>.api.ts`       |
| `src/services/Auth`, `src/hooks/use-auth.ts`, `src/contexts/authContext.tsx` | `src/features/auth/`                    |
| `src/pages/RevenueM`                                                         | `src/features/sale-invoice`             |
| `src/pages/CostM`                                                            | `src/features/purchase-invoice`         |
| `src/pages/Material/*`                                                       | `src/features/material`                 |
| `src/pages/BusinessHousehold`                                                | `src/features/business-household`       |
| `src/types/dto/<x>.ts`                                                       | `src/features/<x>/types.ts`             |
| `src/lib/validations/<x>.schema.ts`                                          | `src/features/<x>/schemas.ts`           |
| `src/components/Shadcn`                                                      | `src/components/ui`                     |
| `src/components/BaseComponents`                                              | `src/components/common`                 |
| `src/enum/*`                                                                 | `src/constants/*`, `src/types/api.ts`   |
| `src/layout/`                                                                | `src/layouts/`                          |
| `src/mocks/`                                                                 | removed (if unused)                     |
