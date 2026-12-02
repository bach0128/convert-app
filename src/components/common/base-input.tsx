import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

// TEMPORARY: used by Formik pages. Replaced by `Input` / `PasswordInput`
// inside shadcn `FormField` as each feature migrates to react-hook-form.

type BaseInputProps = React.ComponentProps<'input'> & {
  isError?: boolean;
  isReadonly?: boolean;
};

export function BaseInput({
  isError,
  isReadonly,
  className,
  type,
  ...props
}: BaseInputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';

  const inputClass = cn(
    'h-9 w-full rounded-lg',
    isError && 'border-destructive focus-visible:border-destructive',
    isReadonly && 'bg-muted text-muted-foreground',
    isPassword && 'pr-8',
    className
  );

  if (!isPassword) {
    return (
      <Input
        {...props}
        type={type}
        readOnly={isReadonly}
        className={inputClass}
      />
    );
  }

  return (
    <div className="relative w-full">
      <Input
        {...props}
        className={inputClass}
        type={showPassword ? 'text' : 'password'}
      />
      <button
        type="button"
        className="absolute top-1/2 right-2 -translate-y-1/2"
        onClick={() => setShowPassword((v) => !v)}
        aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
      >
        {showPassword ? (
          <EyeOff className="size-4 text-muted-foreground" />
        ) : (
          <Eye className="size-4 text-muted-foreground" />
        )}
      </button>
    </div>
  );
}
