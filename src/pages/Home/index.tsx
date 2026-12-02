import { useState } from 'react';
import { ExcelUploader } from '@/components/common/excel-uploader';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { ExcelData } from '@/types/excel';

export default function HomePage() {
  const [rows, setRows] = useState<ExcelData[]>([]);
  const headers = rows.length > 0 ? Object.keys(rows[0]) : [];

  return (
    <div className="flex flex-1 flex-col gap-4 px-10 py-3">
      <ExcelUploader onChange={setRows} />

      {rows.length > 0 && (
        <Card className="flex min-h-0 flex-1 flex-col">
          <CardHeader>
            <CardTitle>Dữ liệu Excel</CardTitle>
            <CardDescription>{rows.length} dòng</CardDescription>
          </CardHeader>
          <CardContent className="flex min-h-0 flex-1 flex-col">
            <div className="flex-1 overflow-auto rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    {headers.map((header) => (
                      <TableHead key={header} className="font-semibold">
                        {header}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((row, rowIndex) => (
                    <TableRow key={rowIndex}>
                      {headers.map((header) => (
                        <TableCell key={header}>
                          {String(row[header] ?? '')}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
