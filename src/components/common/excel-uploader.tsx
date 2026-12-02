import { useRef, useState } from 'react';
import * as XLSX from 'xlsx';
import { CloudUpload, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toastNotification } from '@/lib/toast';
import type { ExcelCell, ExcelData } from '@/types/excel';

type ExcelUploaderProps = {
  onChange: (rows: ExcelData[]) => void;
  title?: string;
};

/** Reads the first sheet of an .xlsx/.xls file into row objects keyed by header. */
const parseWorkbook = (buffer: ArrayBuffer): ExcelData[] => {
  const workbook = XLSX.read(new Uint8Array(buffer), { type: 'array' });
  const worksheet = workbook.Sheets[workbook.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json<ExcelCell[]>(worksheet, {
    header: 1,
    defval: '',
  });
  if (rows.length === 0) return [];

  const headers = rows[0].map(String);
  return rows
    .slice(1)
    .map((row) =>
      Object.fromEntries(headers.map((header, i) => [header, row[i] ?? '']))
    );
};

export function ExcelUploader({
  onChange,
  title = 'Nhập file',
}: ExcelUploaderProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [fileName, setFileName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    setFileName(file.name);
    try {
      const rows = parseWorkbook(await file.arrayBuffer());
      if (rows.length === 0)
        toastNotification('File không có dữ liệu.', 'error');
      onChange(rows);
    } catch {
      toastNotification(
        'Có lỗi khi tải dữ liệu lên. Vui lòng kiểm tra lại file.',
        'error'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const clearData = () => {
    onChange([]);
    setFileName('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="flex items-center gap-4">
      <Button
        type="button"
        variant="outline"
        onClick={() => fileInputRef.current?.click()}
        disabled={isLoading}
      >
        {isLoading ? <Loader2 className="animate-spin" /> : <CloudUpload />}
        {isLoading ? 'Đang tải...' : title}
      </Button>

      {fileName && (
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">
            File đã chọn: {fileName}
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={clearData}
            disabled={isLoading}
          >
            Hủy
          </Button>
        </div>
      )}

      <input
        type="file"
        accept=".xlsx,.xls"
        onChange={handleFileUpload}
        ref={fileInputRef}
        className="hidden"
      />
    </div>
  );
}
