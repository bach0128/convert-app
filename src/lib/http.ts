import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { ROUTE_PATH } from '@/constants/routes';
import {
  clearAuthStorage,
  getAccessToken,
  getRefreshToken,
  setTokens,
} from '@/lib/storage';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
const REFRESH_TOKEN_URL = '/auth/refresh_token';

export const http = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// ---------------------------------------------------------------- request

http.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ---------------------------------------------------------------- refresh

type RetriableRequest = InternalAxiosRequestConfig & { _retry?: boolean };

/** Shared in-flight refresh so concurrent 401s trigger a single refresh call. */
let refreshPromise: Promise<string> | null = null;

const refreshAccessToken = async (refreshToken: string): Promise<string> => {
  // Plain axios (not `http`) so this call bypasses the interceptors.
  const { data } = await axios.post<{
    access_token: string;
    refresh_token?: string;
  }>(`${BASE_URL}${REFRESH_TOKEN_URL}`, { refresh_token: refreshToken });

  setTokens({
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
  });
  return data.access_token;
};

const redirectToSignin = () => {
  clearAuthStorage();
  if (!window.location.pathname.startsWith(ROUTE_PATH.SIGNIN)) {
    window.location.href = ROUTE_PATH.SIGNIN;
  }
};

http.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const request = error.config as RetriableRequest | undefined;

    if (error.response?.status !== 401 || !request || request._retry) {
      return Promise.reject(error);
    }

    const refreshToken = getRefreshToken();
    if (!refreshToken) {
      redirectToSignin();
      return Promise.reject(error);
    }

    try {
      refreshPromise ??= refreshAccessToken(refreshToken).finally(() => {
        refreshPromise = null;
      });
      const newAccessToken = await refreshPromise;

      request._retry = true;
      request.headers.Authorization = `Bearer ${newAccessToken}`;
      return http.request(request);
    } catch (refreshError) {
      redirectToSignin();
      return Promise.reject(refreshError);
    }
  }
);
