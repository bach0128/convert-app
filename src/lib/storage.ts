import { STORAGE_KEY } from '@/constants/storage-keys';

/**
 * Tokens are stored in localStorage when "remember me" is on,
 * otherwise in sessionStorage.
 */
export const isRememberMe = (): boolean =>
  localStorage.getItem(STORAGE_KEY.REMEMBER_ME) === 'true';

export const setRememberMe = (value: boolean): void => {
  localStorage.setItem(STORAGE_KEY.REMEMBER_ME, String(value));
};

const getTokenStorage = (): Storage =>
  isRememberMe() ? localStorage : sessionStorage;

export const getAccessToken = (): string | null =>
  getTokenStorage().getItem(STORAGE_KEY.ACCESS_TOKEN);

export const getRefreshToken = (): string | null =>
  getTokenStorage().getItem(STORAGE_KEY.REFRESH_TOKEN);

export const setTokens = (tokens: {
  accessToken: string;
  refreshToken?: string;
}): void => {
  const storage = getTokenStorage();
  storage.setItem(STORAGE_KEY.ACCESS_TOKEN, tokens.accessToken);
  if (tokens.refreshToken) {
    storage.setItem(STORAGE_KEY.REFRESH_TOKEN, tokens.refreshToken);
  }
};

export const removeFromStorages = (keys: string[]): void => {
  keys.forEach((key) => {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  });
};

export const clearAuthStorage = (): void => {
  removeFromStorages([
    STORAGE_KEY.ACCESS_TOKEN,
    STORAGE_KEY.REFRESH_TOKEN,
    STORAGE_KEY.USER_PREFERENCES,
  ]);
};
