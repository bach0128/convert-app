import { format, isValid, parseISO } from 'date-fns';

export const DATE_FORMAT = 'dd/MM/yyyy';

/** Format a Date or ISO string as dd/MM/yyyy. Returns '' for empty/invalid input. */
export function formatDate(
  value: Date | string | null | undefined,
  pattern: string = DATE_FORMAT
): string {
  if (!value) return '';
  const date = typeof value === 'string' ? parseISO(value) : value;
  return isValid(date) ? format(date, pattern) : '';
}

export function formatCurrency(value: number | null | undefined): string {
  return (value ?? 0).toLocaleString('vi-VN');
}
