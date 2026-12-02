import type { BusinessStatus } from '@/constants/status';
import { cn } from '@/lib/utils';

const STATUS_STYLE: Record<BusinessStatus, string> = {
  active: 'bg-green-200 text-green-800',
  stop: 'bg-red-200 text-red-800',
  new: 'bg-gray-200 text-gray-800',
};

const STATUS_LABEL: Record<BusinessStatus, string> = {
  active: 'Đang hoạt động',
  stop: 'Ngưng hoạt động',
  new: 'Tạo mới',
};

type StatusBadgeProps = {
  status: BusinessStatus;
  wrapperClass?: string;
};

export function StatusBadge({ status, wrapperClass }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex w-[200px] items-center justify-center rounded-lg px-2.5 py-2 text-xs font-medium',
        STATUS_STYLE[status] ?? 'bg-gray-200 text-gray-800',
        wrapperClass
      )}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}
