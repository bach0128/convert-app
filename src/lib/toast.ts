import { toast } from 'sonner';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export function toastNotification(
  message: string,
  type: ToastType = 'info',
  description?: string
) {
  const options = { description };
  switch (type) {
    case 'success':
      return toast.success(message, options);
    case 'error':
      return toast.error(message, options);
    case 'warning':
      return toast.warning(message, options);
    default:
      return toast(message, options);
  }
}
