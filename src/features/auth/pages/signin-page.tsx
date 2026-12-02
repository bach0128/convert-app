import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { PasswordInput } from '@/components/common/password-input';
import { Button } from '@/components/ui/button';
import { CardContent, CardFooter } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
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
import { setRememberMe } from '@/lib/storage';
import { useSigninMutation } from '../api/auth.queries';
import { AuthCard } from '../components/auth-card';
import { signinSchema, type SigninFormValues } from '../schemas';

export default function SigninPage() {
  const navigate = useNavigate();
  const signin = useSigninMutation();

  const form = useForm<SigninFormValues>({
    resolver: zodResolver(signinSchema),
    defaultValues: { email: '', password: '', rememberMe: false },
  });

  const handleSubmit = ({ rememberMe, ...credentials }: SigninFormValues) => {
    // Must be set before tokens are saved: it decides local vs session storage.
    setRememberMe(rememberMe);
    signin.mutate(credentials, {
      onSuccess: () => navigate(ROUTE_PATH.HOME, { replace: true }),
    });
  };

  return (
    <AuthCard
      title="Chào mừng quay trở lại"
      description="Vui lòng nhập email và mật khẩu để đăng nhập."
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>Email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="john.doe@example.com"
                      autoComplete="email"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>Mật khẩu</FormLabel>
                  <FormControl>
                    <PasswordInput
                      placeholder="Điền mật khẩu"
                      autoComplete="current-password"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex items-center justify-between">
              <FormField
                control={form.control}
                name="rememberMe"
                render={({ field }) => (
                  <FormItem className="flex items-center gap-2">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={(checked) =>
                          field.onChange(checked === true)
                        }
                      />
                    </FormControl>
                    <FormLabel className="font-normal">
                      Ghi nhớ đăng nhập
                    </FormLabel>
                  </FormItem>
                )}
              />
              <Link
                to={ROUTE_PATH.RESET_PASSWORD}
                className="text-sm hover:underline"
              >
                Quên mật khẩu?
              </Link>
            </div>
          </CardContent>

          <CardFooter className="mt-6 flex flex-col gap-4">
            <Button
              type="submit"
              className="w-full"
              disabled={signin.isPending}
            >
              Đăng nhập
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Bạn chưa có tài khoản?{' '}
              <Link
                to={ROUTE_PATH.SIGNUP}
                className="font-medium text-foreground hover:underline"
              >
                Đăng ký
              </Link>
            </p>
          </CardFooter>
        </form>
      </Form>
    </AuthCard>
  );
}
