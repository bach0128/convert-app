import { z } from 'zod';

export const materialSchema = z.object({
  name: z.string().trim().min(1, 'Vui lòng điền tên sản phẩm'),
  unitId: z.string().min(1, 'Vui lòng chọn đơn vị tính'),
  groupId: z.string().min(1, 'Vui lòng chọn nhóm hàng hóa dịch vụ'),
  price: z
    .string()
    .trim()
    .min(1, 'Vui lòng điền giá sản phẩm')
    .regex(/^\d+(\.\d+)?$/, 'Giá sản phẩm không hợp lệ'),
  description: z.string(),
  statusId: z.number(),
});

export const materialUnitSchema = z.object({
  name: z.string().trim().min(1, 'Vui lòng điền tên đơn vị tính'),
  statusId: z.number(),
});

export type MaterialFormValues = z.infer<typeof materialSchema>;
export type MaterialUnitFormValues = z.infer<typeof materialUnitSchema>;
