import type { ReactNode } from 'react';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

type RowActionsProps = {
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
};

function ActionButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={label}
          onClick={onClick}
        >
          {children}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

/** Icon buttons (view / edit / delete) for the last column of a table. */
export function RowActions({ onView, onEdit, onDelete }: RowActionsProps) {
  return (
    <div className="flex items-center gap-1">
      {onView && (
        <ActionButton label="Xem chi tiết" onClick={onView}>
          <Eye />
        </ActionButton>
      )}
      {onEdit && (
        <ActionButton label="Chỉnh sửa" onClick={onEdit}>
          <Pencil />
        </ActionButton>
      )}
      {onDelete && (
        <ActionButton label="Xóa" onClick={onDelete}>
          <Trash2 />
        </ActionButton>
      )}
    </div>
  );
}
