import type { Control, FieldPath, FieldValues } from 'react-hook-form';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export type TextFieldConfig<TValues extends FieldValues> = {
  name: FieldPath<TValues>;
  label: string;
  required?: boolean;
  placeholder?: string;
};

type FormTextFieldsProps<TValues extends FieldValues> = {
  control: Control<TValues>;
  fields: readonly TextFieldConfig<TValues>[];
  readOnly?: boolean;
  className?: string;
};

/** Renders a list of plain text inputs bound to react-hook-form. */
export function FormTextFields<TValues extends FieldValues>({
  control,
  fields,
  readOnly = false,
  className,
}: FormTextFieldsProps<TValues>) {
  return (
    <div className={cn('grid gap-4', className)}>
      {fields.map(({ name, label, required, placeholder }) => (
        <FormField
          key={name}
          control={control}
          name={name}
          render={({ field }) => (
            <FormItem>
              <FormLabel required={required}>{label}</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  value={String(field.value ?? '')}
                  placeholder={placeholder}
                  readOnly={readOnly}
                  className={cn(readOnly && 'bg-muted')}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      ))}
    </div>
  );
}
