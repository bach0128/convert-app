import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

type LoadingProps = {
  /** Full-screen overlay (default) or inline spinner. */
  fullScreen?: boolean;
  text?: string;
  className?: string;
};

export function Loading({ fullScreen = true, text, className }: LoadingProps) {
  const spinner = (
    <div
      role="status"
      aria-live="polite"
      className={cn('flex flex-col items-center gap-2', className)}
    >
      <Loader2 className="size-10 animate-spin text-primary" />
      <span className={cn(!text && 'sr-only')}>{text ?? 'Đang tải...'}</span>
    </div>
  );

  if (!fullScreen) return spinner;

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-background/60"
      data-testid="loading-spinner"
    >
      {spinner}
    </div>
  );
}
