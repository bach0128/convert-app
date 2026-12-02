---
name: shadcn-ui
description: shadcn/ui + Tailwind v4 usage in convert-app. Use when adding or using UI components (button, dialog, form, select, table, popover, calendar, toast/sonner, sidebar...), building forms or dialogs, styling with Tailwind/cn, theming via CSS variables, or when unsure whether to edit a component in src/components/ui.
---

# shadcn/ui in convert-app

Config: `components.json` (style `new-york`, baseColor `stone`, icons `lucide`, aliases `ui → @/components/ui`).
Theme tokens: `src/index.css` (Tailwind v4 `@theme` + CSS variables, light and dark).

## Adding components

```bash
npx shadcn@latest add dialog form select
```

- Generated files go to `src/components/ui/`. Commit them as generated.
- Check `src/components/ui/` first. Don't add duplicates.
- **Don't change primitives for one-off needs.** Pass `className`, or wrap the primitive in `src/components/common/`.
- If you have to change a primitive globally (e.g., a new variant), add it through its `cva` variants and note the change in the PR.

## Composition rules

- Use `cn()` from `@/lib/utils` to merge classes. Never concatenate class strings by hand.
- Use semantic tokens: `bg-background`, `bg-muted`, `text-muted-foreground`, `border-input`, `text-destructive`, `bg-primary text-primary-foreground`. Avoid `text-blue-600`, `bg-white`, and similar raw colors.
- Icons come from `lucide-react`. Inside buttons, shadcn sizes them automatically. Don't set `width/height` props.
- Use `asChild` to render a primitive as another element (`<Button asChild><Link to=...>…</Link></Button>`).

## Patterns

### Form field (react-hook-form)

```tsx
<FormField
  control={form.control}
  name="customerName"
  render={({ field }) => (
    <FormItem>
      <FormLabel required>Tên người mua hàng</FormLabel>
      <FormControl>
        <Input {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
```

### Select inside a form

```tsx
<FormField
  control={form.control}
  name="unitId"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Đơn vị tính</FormLabel>
      <Select onValueChange={field.onChange} value={field.value}>
        <FormControl>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Chọn đơn vị" />
          </SelectTrigger>
        </FormControl>
        <SelectContent>
          {units.map((u) => (
            <SelectItem key={u.id} value={String(u.id)}>
              {u.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <FormMessage />
    </FormItem>
  )}
/>
```

### Dialog with a form

```tsx
<Dialog open={open} onOpenChange={onOpenChange}>
  <DialogContent className="sm:max-w-2xl">
    <DialogHeader>
      <DialogTitle>Thông tin hóa đơn</DialogTitle>
    </DialogHeader>
    <SaleInvoiceForm id="create-sale-invoice" onSubmit={handleSubmit} />
    <DialogFooter>
      <Button variant="outline" onClick={() => onOpenChange(false)}>
        Hủy
      </Button>
      <Button type="submit" form="create-sale-invoice" disabled={isPending}>
        Lưu
      </Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

### Confirm action

Use `ConfirmDialog` from `@/components/common/confirm-dialog`. Don't rebuild an AlertDialog per page.

### Tables

Use `DataTable` / `EditableTable` from `@/components/common`, which wrap `@/components/ui/table` + TanStack Table. Columns are `ColumnDef<T>[]`. Editable cells use `meta: { editable: true }` (typed in `src/types/tanstack-table.d.ts`).

### Toasts

Use `toastNotification(message, 'success' | 'error' | 'info' | 'warning')` from `@/lib/toast` (a wrapper over sonner). Mutation errors are already toasted globally.

## Accessibility

- Every input has a `FormLabel` or `aria-label`.
- Icon-only buttons need `aria-label` or a `Tooltip` plus `sr-only` text.
- Don't put `onClick` on a bare `svg`/`div`. Use `<Button variant="ghost" size="icon">`.
