import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const STATUS_OPTIONS = [
  { value: '3', label: 'Tạo mới' },
  { value: '2', label: 'Ngưng hoạt động' },
  { value: '1', label: 'Đang hoạt động' },
] as const;

type SelectStatusProps = {
  onChange: (value: string) => void;
  defaultValue?: string;
  value?: string;
};

export function SelectStatus({
  onChange,
  defaultValue,
  value,
}: SelectStatusProps) {
  return (
    <Select onValueChange={onChange} defaultValue={defaultValue} value={value}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Chọn trạng thái" />
      </SelectTrigger>
      <SelectContent className="max-h-[400px] overflow-y-auto">
        <SelectGroup>
          {STATUS_OPTIONS.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
