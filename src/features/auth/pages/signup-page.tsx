import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { PasswordInput } from '@/components/common/password-input';
import { Button } from '@/components/ui/button';
import { CardContent, CardFooter } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { ROUTE_PATH } from '@/constants/routes';
import { useSignupMutation } from '../api/auth.queries';
import { AuthCard } from '../components/auth-card';
import { signupSchema, type SignupFormValues } from '../schemas';

type TextFieldName = Exclude<
  keyof SignupFormValues,
  'password' | 'confirmPassword'
>;

const TEXT_FIELDS: {
  name: TextFieldName;
  label: string;
  placeholder: string;
  type?: string;
}[] = [
  { name: 'tax_code', label: 'Mã số thuế', placeholder: 'Nhập mã số thuế' },
  {
    name: 'name',
    label: 'Tên người đăng ký',
    placeholder: 'Tên người đăng ký',
  },
  { name: 'email', label: 'Email', placeholder: 'Email', type: 'email' },
];

export default function SignupPage() {
  const navigate = useNavigate();
  const signup = useSignupMutation();

  const form = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      tax_code: '',
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const handleSubmit = (values: SignupFormValues) =>
    signup.mutate(values, {
      onSuccess: () => navigate(ROUTE_PATH.SIGNIN, { replace: true }),
    });

  return (
    <AuthCard
      title="Phần mềm kế toán"
      description="Hệ thống kế toán đơn giản, hỗ trợ hộ kinh doanh kê khai doanh thu, lập tờ khai thuế và quản lý hóa đơn hiệu quả."
      className="max-w-xl px-6"
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <CardContent className="space-y-4">
            {TEXT_FIELDS.map(({ name, label, placeholder, type }) => (
              <FormField
                key={name}
                control={form.control}
                name={name}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel required>{label}</FormLabel>
                    <FormControl>
                      <Input type={type} placeholder={placeholder} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>Mật khẩu</FormLabel>
                  <FormControl>
                    <PasswordInput
                      placeholder="Tạo mật khẩu"
                      autoComplete="new-password"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>Xác nhận mật khẩu</FormLabel>
                  <FormControl>
                    <PasswordInput
                      placeholder="Xác nhận mật khẩu"
                      autoComplete="new-password"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>

          <CardFooter className="mt-6 flex flex-col gap-4">
            <Button
              type="submit"
              className="w-full"
              disabled={signup.isPending}
            >
              Đăng ký tài khoản
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Bạn đã có tài khoản?{' '}
              <Link
                to={ROUTE_PATH.SIGNIN}
                className="font-medium text-foreground hover:underline"
              >
                Đăng nhập ngay
              </Link>
            </p>
          </CardFooter>
        </form>
      </Form>
    </AuthCard>
  );
}
