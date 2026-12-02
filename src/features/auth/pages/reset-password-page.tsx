import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, Mail } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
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
import { useRecoverPasswordMutation } from '../api/auth.queries';
import { AuthCard } from '../components/auth-card';
import {
  recoverPasswordSchema,
  type RecoverPasswordFormValues,
} from '../schemas';

function BackToSigninButton() {
  return (
    <Button asChild variant="ghost" className="w-full">
      <Link to={ROUTE_PATH.SIGNIN}>
        <ArrowLeft />
        Quay lại đăng nhập
      </Link>
    </Button>
  );
}

export default function ResetPasswordPage() {
  const recoverPassword = useRecoverPasswordMutation();
  const form = useForm<RecoverPasswordFormValues>({
    resolver: zodResolver(recoverPasswordSchema),
    defaultValues: { email: '' },
  });

  if (recoverPassword.isSuccess) {
    return (
      <AuthCard
        title="Kiểm tra email của bạn"
        icon={<Mail className="size-6 text-green-600" />}
        description={
          <>
            Chúng tôi đã gửi liên kết đặt lại mật khẩu tới{' '}
            <strong>{recoverPassword.variables.email}</strong>
          </>
        }
      >
        <CardContent>
          <p className="text-center text-sm text-muted-foreground">
            Không nhận được email? Hãy kiểm tra thư mục spam hoặc thử lại.
          </p>
        </CardContent>
        <CardFooter className="mt-6 flex flex-col gap-4">
          <Button
            variant="outline"
            className="w-full"
            onClick={() => recoverPassword.reset()}
          >
            Dùng email khác
          </Button>
          <BackToSigninButton />
        </CardFooter>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Đặt lại mật khẩu"
      description="Nhập email của bạn, chúng tôi sẽ gửi liên kết để đặt lại mật khẩu."
    >
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit((values) =>
            recoverPassword.mutate(values)
          )}
        >
          <CardContent>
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
              disabled={recoverPassword.isPending}
            >
              Gửi liên kết
            </Button>
            <BackToSigninButton />
          </CardFooter>
        </form>
      </Form>
    </AuthCard>
  );
}
