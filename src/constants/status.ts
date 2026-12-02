export type BusinessStatus = 'active' | 'stop' | 'new';

/** `status.id` values used by the API for records with a usage status. */
export const STATUS_OPTIONS = [
  { value: '1', label: 'Đang hoạt động' },
  { value: '2', label: 'Ngưng hoạt động' },
  { value: '3', label: 'Tạo mới' },
] as const;

export const USER_ROLE = {
  ADMIN: 'admin',
  USER: 'user',
} as const;

export type UserRole = (typeof USER_ROLE)[keyof typeof USER_ROLE];
