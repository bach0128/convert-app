import type { PropsWithChildren } from 'react';
import { cn } from '@/lib/utils';

// TEMPORARY: used by Formik pages. Replaced by shadcn `FormItem` /
// `FormLabel` / `FormMessage` as each feature migrates to react-hook-form.

type FormGroupProps = PropsWithChildren<{
  errorMsg?: string | string[];
  label?: string;
  wrapperClass?: string;
  childrenClass?: string;
  labelClass?: string;
  required?: boolean;
}>;

export function FormGroup({
  children,
  errorMsg,
  label,
  wrapperClass = 'flex flex-col justify-start space-y-1 text-left',
  labelClass,
  childrenClass,
  required = false,
}: FormGroupProps) {
  const errors = errorMsg ? ([] as string[]).concat(errorMsg) : [];

  return (
    <div className={wrapperClass}>
      <label>
        {label && (
          <span className={cn('mb-1 text-base font-medium', labelClass)}>
            {label}
            {required && <span className="text-destructive"> *</span>}
          </span>
        )}
        <div className={cn('mt-1', childrenClass)}>{children}</div>
      </label>
      {errors.map((error) => (
        <span key={error} className="mt-1 text-xs text-destructive">
          {error}
        </span>
      ))}
    </div>
  );
}
