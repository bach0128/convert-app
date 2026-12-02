import { ChevronLeft, File, FilterIcon, Plus, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DatePicker } from '@/components/common/date-picker';
import { Button } from '@/components/ui/button';

export type DateRange = { from?: Date; to?: Date };

type InvoiceListToolbarProps = {
  dateRange: DateRange;
  onDateRangeChange: (range: DateRange) => void;
  onCreate: () => void;
  isDeleteDisabled?: boolean;
};

/** Back / create / date-range / delete / export bar for invoice list pages. */
export function InvoiceListToolbar({
  dateRange,
  onDateRangeChange,
  onCreate,
  isDeleteDisabled = false,
}: InvoiceListToolbarProps) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <Button variant="outline" onClick={() => navigate(-1)}>
          <ChevronLeft /> Quay lại
        </Button>
        <Button variant="outline" onClick={onCreate}>
          <Plus /> Thêm mới
        </Button>
      </div>

      <div className="flex justify-between py-2">
        <div className="flex items-center gap-2 text-sm font-medium">
          Từ ngày
          <DatePicker
            value={dateRange.from}
            onChange={(from) => onDateRangeChange({ ...dateRange, from })}
          />
          Đến ngày
          <DatePicker
            value={dateRange.to}
            onChange={(to) => onDateRangeChange({ ...dateRange, to })}
          />
          <Button aria-label="Lọc">
            <FilterIcon />
          </Button>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" disabled={isDeleteDisabled}>
            <Trash2 /> Xóa
          </Button>
          <Button variant="outline">
            <File /> Xuất file
          </Button>
        </div>
      </div>
    </div>
  );
}
