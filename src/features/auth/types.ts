export interface UserDto {
  id: number;
  email: string;
  tax_code: string;
  name: string;
  isActive: boolean;
  role: string;
}

export interface SigninPayload {
  email: string;
  password: string;
}

export interface SigninResponse {
  access_token: string;
  refresh_token: string;
  user: UserDto;
}

export interface SignupPayload extends SigninPayload {
  tax_code: string;
  name: string;
  confirmPassword: string;
}

export interface RecoverPasswordPayload {
  email: string;
}

export interface ChangePasswordPayload {
  current_password: string;
  new_password: string;
}

export interface MessageResponse {
  message?: string;
}
