import type { ReactNode } from 'react';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';

type AuthCardProps = {
  title: string;
  description?: ReactNode;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
};

/** Centered card shell shared by all auth pages. */
export function AuthCard({
  title,
  description,
  icon,
  className,
  children,
}: AuthCardProps) {
  return (
    <div className="flex h-full min-h-screen flex-1 items-center justify-center bg-gray-50 p-4">
      <Card className={cn('w-full max-w-md', className)}>
        <CardHeader className="space-y-1 text-center">
          {icon && (
            <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-muted">
              {icon}
            </div>
          )}
          <CardTitle className="text-2xl font-bold">{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
        {children}
      </Card>
    </div>
  );
}
