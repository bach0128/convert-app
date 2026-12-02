import {
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { ROUTE_PATH } from '@/constants/routes';
import {
  clearAuthStorage,
  getAccessToken,
  getRefreshToken,
  setTokens,
} from '@/lib/storage';
import { authApi } from './auth.api';
import { authKeys } from './auth.keys';

export const hasAuthToken = (): boolean =>
  !!getAccessToken() || !!getRefreshToken();

export const authQueries = {
  me: () =>
    queryOptions({
      queryKey: authKeys.me(),
      queryFn: authApi.me,
      enabled: hasAuthToken(),
      staleTime: 5 * 60 * 1000,
      retry: false,
      meta: { skipErrorToast: true },
    }),
};

export const useMeQuery = () => useQuery(authQueries.me());

/** The signed-in user, or `undefined` while loading / signed out. */
export const useCurrentUser = () => useMeQuery().data;

export const useSigninMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authApi.signin,
    onSuccess: (data) => {
      setTokens({
        accessToken: data.access_token,
        refreshToken: data.refresh_token,
      });
      queryClient.setQueryData(authKeys.me(), data.user);
    },
  });
};

export const useSignupMutation = () =>
  useMutation({
    mutationFn: authApi.signup,
    meta: { successMessage: 'Đăng ký tài khoản thành công.' },
  });

export const useRecoverPasswordMutation = () =>
  useMutation({ mutationFn: authApi.recoverPassword });

export const useChangePasswordMutation = () =>
  useMutation({
    mutationFn: authApi.changePassword,
    meta: { successMessage: 'Đổi mật khẩu thành công.' },
  });

export const useLogout = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return () => {
    clearAuthStorage();
    queryClient.clear();
    navigate(ROUTE_PATH.SIGNIN, { replace: true });
  };
};
