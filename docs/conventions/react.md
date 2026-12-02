# React Conventions

## Components

- Function components only. Pages use `export default` (needed for `React.lazy`). Everything else uses **named exports**.
- Type props with `type XxxProps = { ... }` above the component. Don't use `React.FC`.
- One component per file. Small private sub-components in the same file are fine if only that file uses them.
- Keep files under ~200 lines. Once a page passes that, extract columns, dialogs, forms, and sections into `features/<f>/components/`.
- Pages are thin: they read route params, call feature hooks, and compose components.
- Don't use `React.` namespace imports for hooks. Import them: `import { useState } from 'react'`.

## Naming

| Thing           | Convention                                             | Example                    |
| --------------- | ------------------------------------------------------ | -------------------------- |
| Files & folders | kebab-case                                             | `sale-invoice-columns.tsx` |
| Components      | PascalCase                                             | `SaleInvoiceColumns`       |
| Hooks           | `useXxx`, file `use-xxx.ts`                            | `useSaleInvoiceQuery`      |
| Constants       | UPPER_SNAKE for values, PascalCase for `as const` maps | `ROUTE_PATH`               |
| Event handlers  | `handleXxx` inside, `onXxx` as props                   | `onSubmit={handleSubmit}`  |
| Booleans        | `is/has/can/should` prefix                             | `isEditing`                |

## State

- **Server state belongs to TanStack Query.** Never copy query data into `useState` with a `useEffect`. Read `data` directly, or derive from it with `useMemo` / `select`.
- Local UI state (dialog open, edit mode) → `useState`.
- Form state → react-hook-form (see [forms.md](forms.md)).
- Shareable state (filters, pagination, tab) → URL search params where it makes sense.
- Derive instead of syncing: if a value can be computed from props/state, compute it during render.

## Effects

- `useEffect` is only for syncing with external systems (DOM APIs, subscriptions, timers).
- Never run side effects during render: no navigation, `logout()`, toasts, or `setState` in the component body.
- Don't use effects for data fetching (use Query) or for resetting a form from data (use RHF `values` / `reset` in a handler).
- No `// eslint-disable-next-line` for exhaustive-deps. Fix the dependency instead.

## Performance

- The React Compiler is enabled, so don't add `useMemo` / `useCallback` / `memo` unless profiling shows a need.
- Define TanStack Table `columns` outside the component, or in a hook that returns a stable array.
- Lazy-load route pages with `React.lazy` in `src/app/router.tsx`.

## Styling

- Tailwind utility classes only. Merge conditional classes with `cn()` from `@/lib/utils`.
- Use theme tokens (`bg-background`, `text-muted-foreground`, `border-input`) instead of raw colors where possible.
- Don't edit shadcn primitives for one-off styling. Pass `className` instead.

## Imports

Order (Prettier/ESLint keeps them grouped):

1. `react`, then third-party packages
2. `@/app`, `@/components`, `@/features`, `@/lib`, `@/constants`, `@/types`, `@/hooks`
3. Relative imports (`./`, `../`) only inside the same feature folder

- Import a feature's public API from `@/features/<f>` (its `index.ts`), not its internals, when importing from another feature.
- Use `import type` for type-only imports (`verbatimModuleSyntax` is on).

## Don'ts

- No commented-out code. Git keeps history.
- No `console.log` left in committed code.
- No `Math.random()` keys or ids. Use `crypto.randomUUID()` or `uuid`.
- No inline magic strings for routes or storage keys. Use `@/constants`.
