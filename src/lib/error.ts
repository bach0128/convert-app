import { isAxiosError } from 'axios';

type ApiErrorBody = {
  message?: string;
  msg?: string;
  errors?: ArrayLike<{ messages?: string | string[] }>;
};

const DEFAULT_ERROR_MESSAGE = 'Đã có lỗi xảy ra';

export const getErrorMessage = (error: unknown): string => {
  if (!error) return DEFAULT_ERROR_MESSAGE;

  if (isAxiosError<ApiErrorBody>(error)) {
    const body = error.response?.data;
    const firstFieldError = body?.errors?.[0]?.messages;
    const fieldMessage = Array.isArray(firstFieldError)
      ? firstFieldError[0]
      : firstFieldError;
    return (
      fieldMessage ||
      body?.message ||
      body?.msg ||
      error.message ||
      DEFAULT_ERROR_MESSAGE
    );
  }

  if (error instanceof Error) return error.message;
  if (typeof error === 'string') return error;

  return DEFAULT_ERROR_MESSAGE;
};
