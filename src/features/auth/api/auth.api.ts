import { http } from '@/lib/http';
import { ROUTE_PATH } from '@/constants/routes';
import type {
  ChangePasswordPayload,
  MessageResponse,
  RecoverPasswordPayload,
  SigninPayload,
  SigninResponse,
  SignupPayload,
  UserDto,
} from '../types';

const AUTH_ENDPOINT = {
  SIGNIN: '/auth/signin',
  SIGNUP: '/auth/signup',
  ME: '/auth/me',
  RECOVER: 'recover',
  CHANGE_PASSWORD: '/auth/change_password',
} as const;

export const authApi = {
  signin: async (payload: SigninPayload): Promise<SigninResponse> =>
    (await http.post<SigninResponse>(AUTH_ENDPOINT.SIGNIN, payload)).data,

  signup: async (payload: SignupPayload): Promise<MessageResponse> =>
    (await http.post<MessageResponse>(AUTH_ENDPOINT.SIGNUP, payload)).data,

  me: async (): Promise<UserDto> =>
    (await http.get<UserDto>(AUTH_ENDPOINT.ME)).data,

  recoverPassword: async (
    payload: RecoverPasswordPayload
  ): Promise<MessageResponse> =>
    (
      await http.post<MessageResponse>(AUTH_ENDPOINT.RECOVER, payload, {
        params: {
          redirect_to: `${window.location.origin}${ROUTE_PATH.RESET_PASSWORD}`,
        },
      })
    ).data,

  changePassword: async (
    payload: ChangePasswordPayload
  ): Promise<MessageResponse> =>
    (await http.post<MessageResponse>(AUTH_ENDPOINT.CHANGE_PASSWORD, payload))
      .data,
};
