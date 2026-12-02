# Forms Conventions (react-hook-form + zod + shadcn)

## Stack

- `react-hook-form` for state, `@hookform/resolvers/zod` for validation, shadcn `<Form>` components (`@/components/ui/form`) for markup and error display.
- Formik isn't used.

## Pattern

```tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { saleInvoiceSchema, type SaleInvoiceFormValues } from '../schemas';

type SaleInvoiceFormProps = {
  defaultValues?: SaleInvoiceFormValues;
  onSubmit: (values: SaleInvoiceFormValues) => void;
  isPending?: boolean;
};

export function SaleInvoiceForm({
  defaultValues,
  onSubmit,
  isPending,
}: SaleInvoiceFormProps) {
  const form = useForm<SaleInvoiceFormValues>({
    resolver: zodResolver(saleInvoiceSchema),
    defaultValues: { taxCode: '', customerName: '', ...defaultValues },
  });

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
      >
        <FormField
          control={form.control}
          name="taxCode"
          render={({ field }) => (
            <FormItem>
              <FormLabel required>Mã số thuế</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isPending}>
          Lưu
        </Button>
      </form>
    </Form>
  );
}
```

## Rules

- The schema lives in `features/<f>/schemas.ts`. Form values type = `z.infer<typeof schema>`.
- Always provide complete `defaultValues` so inputs stay controlled.
- **Seeding from server data:** pass `values: mapDtoToForm(data)` to `useForm` (it re-syncs when the data changes), or call `form.reset(...)` in an event handler. Never use `useEffect(() => setValues(...))`.
- Submit goes through a mutation hook: `onSubmit={(v) => mutation.mutate(v, { onSuccess: () => form.reset() })}`.
- Disable the submit button with `mutation.isPending`.
- Read-only mode: pass `disabled` / `readOnly` to inputs. Don't render a second form.
- Numbers: use `z.coerce.number()` for numeric inputs.
- Dialog forms: the form component owns the `<form>`. The dialog footer button uses `form="<form-id>"` with `type="submit"`.
