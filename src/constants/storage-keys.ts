export const STORAGE_KEY = {
  REMEMBER_ME: 'remember_me',
  REFRESH_TOKEN: 'refresh_token',
  ACCESS_TOKEN: 'access_token',
  USER_PREFERENCES: 'user_preferences',
} as const;

export type StorageKey = (typeof STORAGE_KEY)[keyof typeof STORAGE_KEY];
