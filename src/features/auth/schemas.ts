import { z } from 'zod';

const email = z
  .string()
  .min(1, 'Vui lòng nhập email')
  .email('Email không hợp lệ');

export const signinSchema = z.object({
  email,
  password: z.string().min(6, 'Mật khẩu có ít nhất 6 ký tự'),
  rememberMe: z.boolean(),
});

export const signupSchema = z
  .object({
    tax_code: z.string().trim().min(1, 'Vui lòng nhập mã số thuế'),
    name: z.string().trim().min(1, 'Vui lòng nhập tên người đăng ký'),
    email,
    password: z.string().min(6, 'Mật khẩu có ít nhất 6 ký tự'),
    confirmPassword: z.string().min(1, 'Vui lòng xác nhận mật khẩu'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Mật khẩu xác nhận không khớp',
  });

export const recoverPasswordSchema = z.object({ email });

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Vui lòng nhập mật khẩu hiện tại'),
    newPassword: z
      .string()
      .min(8, 'Mật khẩu có ít nhất 8 ký tự')
      .regex(/[A-Z]/, 'Cần ít nhất một chữ in hoa')
      .regex(/[a-z]/, 'Cần ít nhất một chữ thường')
      .regex(/\d/, 'Cần ít nhất một chữ số'),
    confirmPassword: z.string().min(1, 'Vui lòng xác nhận mật khẩu'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Mật khẩu xác nhận không khớp',
  });

export type SigninFormValues = z.infer<typeof signinSchema>;
export type SignupFormValues = z.infer<typeof signupSchema>;
export type RecoverPasswordFormValues = z.infer<typeof recoverPasswordSchema>;
export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;
