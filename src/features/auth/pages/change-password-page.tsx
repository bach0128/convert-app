import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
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
import { useChangePasswordMutation } from '../api/auth.queries';
import { AuthCard } from '../components/auth-card';
import { PasswordStrength } from '../components/password-strength';
import {
  changePasswordSchema,
  type ChangePasswordFormValues,
} from '../schemas';

const FIELDS = [
  {
    name: 'currentPassword',
    label: 'Mật khẩu hiện tại',
    autoComplete: 'current-password',
  },
  { name: 'newPassword', label: 'Mật khẩu mới', autoComplete: 'new-password' },
  {
    name: 'confirmPassword',
    label: 'Xác nhận mật khẩu mới',
    autoComplete: 'new-password',
  },
] as const;

export default function ChangePasswordPage() {
  const navigate = useNavigate();
  const changePassword = useChangePasswordMutation();

  const form = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });
  const newPassword = useWatch({ control: form.control, name: 'newPassword' });

  const handleSubmit = (values: ChangePasswordFormValues) =>
    changePassword.mutate(
      {
        current_password: values.currentPassword,
        new_password: values.newPassword,
      },
      { onSuccess: () => form.reset() }
    );

  return (
    <AuthCard
      title="Đổi mật khẩu"
      description="Nhập mật khẩu hiện tại và chọn mật khẩu mới an toàn."
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <CardContent className="space-y-4">
            {FIELDS.map(({ name, label, autoComplete }) => (
              <FormField
                key={name}
                control={form.control}
                name={name}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel required>{label}</FormLabel>
                    <FormControl>
                      <PasswordInput autoComplete={autoComplete} {...field} />
                    </FormControl>
                    {name === 'newPassword' && (
                      <PasswordStrength password={newPassword} />
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}
          </CardContent>
          <CardFooter className="mt-6 flex flex-col gap-4">
            <Button
              type="submit"
              className="w-full"
              disabled={changePassword.isPending}
            >
              Đổi mật khẩu
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="w-full"
              onClick={() => navigate(-1)}
            >
              Hủy
            </Button>
          </CardFooter>
        </form>
      </Form>
    </AuthCard>
  );
}
