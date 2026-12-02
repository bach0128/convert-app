# convert-app

Invoice / material / business-household management web app (Vietnamese UI).

## Stack

- Vite 6 + React 19 (React Compiler via babel plugin) + TypeScript (strict)
- Tailwind CSS v4 + shadcn/ui (new-york, Radix) + lucide-react icons
- TanStack Query v5 (server state), TanStack Table v8 (tables)
- react-hook-form + zod (forms & validation)
- axios (HTTP), react-router-dom v6, sonner (toasts), date-fns

## Commands

```bash
yarn dev          # start dev server
yarn build        # tsc -b && vite build
yarn type-check   # tsc --noEmit
yarn lint         # eslint .
yarn format       # prettier --write .
```

Always run `yarn type-check && yarn lint` after changes.

## Read before coding

- Folder layout: [STRUCTURE.md](STRUCTURE.md)
- React rules: [docs/conventions/react.md](docs/conventions/react.md)
- TanStack Query rules: [docs/conventions/tanstack-query.md](docs/conventions/tanstack-query.md)
- TypeScript rules: [docs/conventions/typescript.md](docs/conventions/typescript.md)
- Forms: [docs/conventions/forms.md](docs/conventions/forms.md)

Project skills live in `.claude/skills/` (reactjs, shadcn-ui, tanstack-query, typescript).

## Key rules (summary)

- Feature-based structure: code for a domain lives in `src/features/<feature>/`.
- Server state only through TanStack Query hooks in `features/<f>/api/`. Never `await api()` + `refetch()` in components.
- Every query key comes from a key factory and includes all of its variables (ids, filters).
- Forms: react-hook-form + `zodResolver` + shadcn `<Form>`. No Formik.
- shadcn primitives live in `src/components/ui` and are added with `npx shadcn@latest add`.
- Path alias `@/` → `src/`.
- UI text is Vietnamese; code, identifiers, comments, and docs are English.
