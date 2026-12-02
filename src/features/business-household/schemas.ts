import { z } from 'zod';

const required = (message: string) => z.string().trim().min(1, message);

export const updateBusinessHouseholdSchema = z.object({
  name: required('Vui lòng điền tên hộ kinh doanh'),
  owner: required('Vui lòng điền tên người đại diện'),
  address: required('Vui lòng điền địa chỉ kinh doanh'),
  businessType: z.number().min(1, 'Vui lòng chọn ngành nghề kinh doanh'),
  taxPaymentMethod: z.number().min(1, 'Vui lòng chọn hình thức nộp thuế'),
});

export const createBusinessHouseholdSchema =
  updateBusinessHouseholdSchema.extend({
    tax_code: required('Vui lòng điền mã số thuế'),
    phone: z
      .string()
      .trim()
      .min(10, 'Số điện thoại phải có ít nhất 10 chữ số')
      .max(12, 'Số điện thoại không được vượt quá 12 chữ số'),
    email: z.string().trim().email('Vui lòng điền email hợp lệ'),
  });

export type UpdateBusinessHouseholdFormValues = z.infer<
  typeof updateBusinessHouseholdSchema
>;
export type CreateBusinessHouseholdFormValues = z.infer<
  typeof createBusinessHouseholdSchema
>;
