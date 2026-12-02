import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

type SearchInputProps = React.ComponentProps<'input'> & {
  wrapperClass?: string;
};

export function SearchInput({
  wrapperClass,
  className,
  ...props
}: SearchInputProps) {
  return (
    <label
      className={cn(
        'flex h-8 items-center justify-center rounded-md border px-3 shadow-xs',
        wrapperClass
      )}
    >
      <Search className="size-4 shrink-0 text-muted-foreground" />
      <Input
        {...props}
        className={cn(
          'border-none pl-1 shadow-none focus-visible:ring-0',
          className
        )}
      />
    </label>
  );
}
