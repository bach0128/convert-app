import type { Control, FieldPath, FieldValues } from 'react-hook-form';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export type SelectOption = { value: string; label: string };

type FormSelectFieldProps<TValues extends FieldValues> = {
  control: Control<TValues>;
  name: FieldPath<TValues>;
  label: string;
  options: readonly SelectOption[];
  placeholder?: string;
  required?: boolean;
  /** Store the selected value as a number (for numeric ids). */
  numeric?: boolean;
  /** Show the selected label in a read-only input instead of a select. */
  readOnly?: boolean;
  className?: string;
};

export function FormSelectField<TValues extends FieldValues>({
  control,
  name,
  label,
  options,
  placeholder,
  required,
  numeric = false,
  readOnly = false,
  className,
}: FormSelectFieldProps<TValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        const value =
          field.value === undefined || field.value === null || field.value === 0
            ? ''
            : String(field.value);

        return (
          <FormItem className={className}>
            <FormLabel required={required}>{label}</FormLabel>
            {readOnly ? (
              <Input
                readOnly
                className="bg-muted"
                value={options.find((o) => o.value === value)?.label ?? ''}
              />
            ) : (
              <Select
                value={value}
                onValueChange={(next) =>
                  field.onChange(numeric ? Number(next) : next)
                }
              >
                <FormControl>
                  <SelectTrigger className="w-full" onBlur={field.onBlur}>
                    <SelectValue placeholder={placeholder} />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="max-h-[400px]">
                  {options.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
}
