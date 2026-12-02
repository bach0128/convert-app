import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { STATUS_OPTIONS } from '@/constants/status';
import type { MaterialGroupDto } from '../types';

type MaterialGroupDetailDialogProps = {
  group?: MaterialGroupDto;
  onClose: () => void;
};

/** Read-only details: material groups are managed by the system, not editable here. */
export function MaterialGroupDetailDialog({
  group,
  onClose,
}: MaterialGroupDetailDialogProps) {
  const fields = group
    ? [
        { label: 'Mã', value: group.id },
        { label: 'Tỷ lệ thuế GTGT', value: group.vat_rate },
        { label: 'Tỷ lệ thuế TNCN', value: group.pit_rate },
        { label: 'Nhóm HH&DV', value: group.name },
        {
          label: 'Trạng thái sử dụng',
          value:
            STATUS_OPTIONS.find((o) => o.value === String(group.status.id))
              ?.label ?? group.status.name,
        },
        { label: 'Loại ngành nghề', value: group.type },
      ]
    : [];

  return (
    <Dialog open={!!group} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="lg:min-w-[800px]">
        <DialogHeader>
          <DialogTitle>Thông tin nhóm hàng hóa và dịch vụ</DialogTitle>
          <DialogDescription className="sr-only">
            Chi tiết nhóm hàng hóa và dịch vụ
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 sm:grid-cols-3">
          {fields.map(({ label, value }) => (
            <div key={label} className="grid gap-2 text-left">
              <Label>{label}</Label>
              <Input readOnly className="bg-muted" value={value} />
            </div>
          ))}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Đóng
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
