import { apiRequest } from "@/lib/api/client";
import { csrfHeaders, ensureCsrfToken, clearCsrfToken } from "@/lib/api/csrf";
import { listQuery, normalizeList } from "@/lib/api/pagination";
import { clearSessionFlagCookie, setSessionFlagCookie } from "@/lib/api/session-cookie";
import { tokenStore } from "@/lib/api/token-store";
import type {
  AuthTokens,
  AuthUser,
  DeviceSession,
  LoginPayload,
  LoginResponse,
  LogoutPayload,
  PasswordResetConfirmPayload,
  PasswordResetRequestPayload,
  RegisterPayload,
  RegisterResponse,
  TwoFactorConfirmPayload,
  TwoFactorConfirmResponse,
  TwoFactorDisablePayload,
  TwoFactorSetupResponse,
  TwoFactorVerifyPayload,
  VerifyEmailPayload,
  VerifyEmailResponse,
} from "@/features/auth/types/auth.types";

async function withCsrf<T>(fn: () => Promise<T>): Promise<T> {
  await ensureCsrfToken();
  return fn();
}

export const authService = {
  register(payload: RegisterPayload) {
    return apiRequest<RegisterResponse>({
      method: "POST",
      url: "/auth/register/",
      data: payload,
    });
  },

  login(payload: LoginPayload) {
    return apiRequest<LoginResponse>({
      method: "POST",
      url: "/auth/login/",
      data: payload,
    });
  },

  me() {
    return apiRequest<AuthUser>({
      method: "GET",
      url: "/auth/me/",
    });
  },

  async refresh() {
    return withCsrf(() =>
      apiRequest<AuthTokens>({
        method: "POST",
        url: "/auth/token/refresh/",
        data: {},
        headers: csrfHeaders(),
      }),
    );
  },

  async logout(payload: LogoutPayload = {}) {
    return withCsrf(() =>
      apiRequest<void>({
        method: "POST",
        url: "/auth/logout/",
        data: payload,
        headers: csrfHeaders(),
      }),
    );
  },

  async logoutAll() {
    return withCsrf(() =>
      apiRequest<void>({
        method: "POST",
        url: "/auth/logout-all/",
        data: {},
        headers: csrfHeaders(),
      }),
    );
  },

  verifyEmail(payload: VerifyEmailPayload) {
    return apiRequest<VerifyEmailResponse>({
      method: "POST",
      url: "/auth/verify-email/",
      data: payload,
    });
  },

  resendVerification(email: string) {
    return apiRequest<void>({
      method: "POST",
      url: "/auth/resend-verification/",
      data: { email },
    });
  },

  requestPasswordReset(payload: PasswordResetRequestPayload) {
    return apiRequest<void>({
      method: "POST",
      url: "/auth/password/reset/",
      data: payload,
    });
  },

  confirmPasswordReset(payload: PasswordResetConfirmPayload) {
    return apiRequest<void>({
      method: "POST",
      url: "/auth/password/reset/confirm/",
      data: payload,
    });
  },

  async listSessions() {
    const raw = await apiRequest<unknown>({
      method: "GET",
      url: "/auth/sessions/",
      params: listQuery({ pageSize: 100 }),
    });
    return normalizeList<DeviceSession>(raw);
  },

  revokeSession(sessionId: number) {
    return apiRequest<void>({
      method: "DELETE",
      url: `/auth/sessions/${sessionId}/`,
    });
  },

  setup2fa() {
    return apiRequest<TwoFactorSetupResponse>({
      method: "POST",
      url: "/auth/2fa/setup/",
      data: {},
    });
  },

  confirm2fa(payload: TwoFactorConfirmPayload) {
    return apiRequest<TwoFactorConfirmResponse>({
      method: "POST",
      url: "/auth/2fa/confirm/",
      data: payload,
    });
  },

  disable2fa(payload: TwoFactorDisablePayload) {
    return apiRequest<{ detail?: string }>({
      method: "POST",
      url: "/auth/2fa/disable/",
      data: payload,
    });
  },

  verify2fa(payload: TwoFactorVerifyPayload) {
    return apiRequest<LoginResponse>({
      method: "POST",
      url: "/auth/2fa/verify/",
      data: payload,
    });
  },

  persistSession(
    tokens: { access: string; refresh?: string },
    accountType?: AuthUser["account_type"],
  ) {
    tokenStore.setTokens(tokens);
    setSessionFlagCookie(accountType);
  },

  clearClientSession() {
    tokenStore.clear();
    clearCsrfToken();
    clearSessionFlagCookie();
  },
};
