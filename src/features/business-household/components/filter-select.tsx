import type { SelectOption } from '@/components/common/form-select-field';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const ALL = 'all';

type FilterSelectProps = {
  label: string;
  placeholder: string;
  options: SelectOption[];
  value?: string;
  onChange: (value?: string) => void;
};

/** Labeled list filter with an "all" option that clears it. */
export function FilterSelect({
  label,
  placeholder,
  options,
  value,
  onChange,
}: FilterSelectProps) {
  return (
    <div className="flex items-center gap-1.5 text-sm whitespace-nowrap">
      {label}:
      <Select
        value={value ?? ALL}
        onValueChange={(next) => onChange(next === ALL ? undefined : next)}
      >
        <SelectTrigger className="max-w-[280px] truncate">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent className="max-h-[400px]">
          <SelectItem value={ALL}>Tất cả</SelectItem>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
