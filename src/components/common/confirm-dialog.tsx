import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

type ConfirmDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  handleSubmit: () => Promise<void> | void;
  handleCancel?: () => void;
  content?: ReactNode;
  variant?: 'default' | 'destructive';
  isSubmitting?: boolean;
  className?: string;
};

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmText = 'Lưu',
  cancelText = 'Hủy',
  handleSubmit,
  handleCancel,
  content,
  variant = 'default',
  isSubmitting,
  className,
}: ConfirmDialogProps) {
  const handleClose = () => {
    handleCancel?.();
    onOpenChange(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => (next ? onOpenChange(true) : handleClose())}
    >
      <DialogContent
        className={cn('rounded-lg p-6 lg:min-w-[800px]', className)}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription className={cn(!description && 'sr-only')}>
            {description ?? title}
          </DialogDescription>
        </DialogHeader>

        {content}

        <DialogFooter>
          <Button variant="outline" onClick={handleClose} className="px-6">
            {cancelText}
          </Button>
          <Button
            type="submit"
            variant={variant}
            onClick={() => void handleSubmit()}
            className="px-6"
            disabled={isSubmitting}
          >
            {confirmText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
