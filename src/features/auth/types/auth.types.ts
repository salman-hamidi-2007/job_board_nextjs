import type { AccountType, AuthTokens, AuthUser, UserStatus } from "@/types/api";

export type { AccountType, AuthTokens, AuthUser, UserStatus };

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  account_type: AccountType;
  first_name?: string;
  last_name?: string;
}

export interface VerifyEmailPayload {
  token: string;
}

export interface PasswordResetRequestPayload {
  email: string;
}

export interface PasswordResetConfirmPayload {
  token: string;
  new_password: string;
}

export interface LogoutPayload {
  refresh?: string;
}

/** Full login success (access in JSON; refresh usually HttpOnly cookie). */
export interface LoginSuccessResponse {
  access: string;
  refresh?: string;
  email_verified: boolean;
  requires_2fa?: false;
  user: AuthUser;
}

export interface LoginRequires2faResponse {
  requires_2fa: true;
  temp_token: string;
  access?: string;
  refresh?: string;
  email_verified?: boolean;
  user?: AuthUser;
}

export type LoginResponse = LoginSuccessResponse | LoginRequires2faResponse;

export function isLoginRequires2fa(response: LoginResponse): response is LoginRequires2faResponse {
  return response.requires_2fa === true && Boolean(response.temp_token);
}

export interface RegisterResponse {
  user: AuthUser;
  debug_verification_token?: string;
}

export interface VerifyEmailResponse {
  user: AuthUser;
}

export type DeviceSessionStatus = "active" | "revoked" | "expired";

export interface DeviceSession {
  id: number;
  device_label: string;
  user_agent: string;
  ip_address: string | null;
  status: DeviceSessionStatus;
  created_at: string;
  last_seen_at: string;
  revoked_at: string | null;
}

export interface TwoFactorSetupResponse {
  secret: string;
  otpauth_uri: string;
}

export interface TwoFactorConfirmPayload {
  code: string;
}

export interface TwoFactorConfirmResponse {
  recovery_codes: string[];
  detail: string;
}

export interface TwoFactorVerifyPayload {
  temp_token: string;
  code: string;
}

export interface TwoFactorDisablePayload {
  code: string;
}
