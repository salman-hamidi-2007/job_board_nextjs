"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { authRoutes } from "@/constants/routes";
import { authService } from "@/features/auth/services/auth.service";
import type {
  LoginPayload,
  RegisterPayload,
  PasswordResetConfirmPayload,
  PasswordResetRequestPayload,
  TwoFactorConfirmPayload,
  TwoFactorDisablePayload,
  TwoFactorVerifyPayload,
  VerifyEmailPayload,
} from "@/features/auth/types/auth.types";
import { isLoginRequires2fa } from "@/features/auth/types/auth.types";
import { temp2faTokenStore } from "@/features/auth/utils/temp-2fa-token";
import {
  getDashboardPathForAccountType,
  isSafeNextPath,
} from "@/features/auth/utils/dashboard-path";
import { ApiError, getErrorMessage } from "@/lib/api/errors";
import { tokenStore } from "@/lib/api/token-store";

export const authQueryKeys = {
  me: ["auth", "me"] as const,
  sessions: ["auth", "sessions"] as const,
};

export function useCurrentUser(enabled = true) {
  return useQuery({
    queryKey: authQueryKeys.me,
    enabled: enabled && tokenStore.hasSession(),
    queryFn: () => authService.me(),
    retry: false,
    staleTime: 60_000,
  });
}

export function useLoginMutation() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (payload: LoginPayload & { next?: string | null }) =>
      authService.login({ email: payload.email, password: payload.password }).then((response) => ({
        response,
        next: payload.next,
      })),
    onSuccess: async ({ response, next }) => {
      if (isLoginRequires2fa(response)) {
        temp2faTokenStore.set(response.temp_token);
        toast.message("کد تأیید دومرحله‌ای را وارد کنید.");
        const params = new URLSearchParams();
        if (isSafeNextPath(next)) {
          params.set("next", next);
        }
        router.replace(
          params.size > 0 ? `${authRoutes.twoFactor}?${params.toString()}` : authRoutes.twoFactor,
        );
        return;
      }

      if (!response.access) {
        throw new Error("Login did not return access token");
      }

      authService.persistSession({ access: response.access }, response.user.account_type);
      queryClient.setQueryData(authQueryKeys.me, response.user);

      if (response.user.status === "pending_email" || !response.email_verified) {
        toast.message("ورود انجام شد؛ ابتدا ایمیل را تأیید کنید.");
        router.replace(
          `${authRoutes.verifyEmail}?email=${encodeURIComponent(response.user.email)}`,
        );
        return;
      }

      toast.success("ورود موفق بود.");

      const destination = isSafeNextPath(next)
        ? next
        : getDashboardPathForAccountType(response.user.account_type);
      router.replace(destination);
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useVerify2faMutation() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (payload: TwoFactorVerifyPayload & { next?: string | null }) =>
      authService
        .verify2fa({ temp_token: payload.temp_token, code: payload.code })
        .then((response) => ({ response, next: payload.next })),
    onSuccess: async ({ response, next }) => {
      if (isLoginRequires2fa(response) || !("access" in response) || !response.access) {
        throw new Error("2FA verify did not return access token");
      }

      temp2faTokenStore.clear();
      authService.persistSession({ access: response.access }, response.user.account_type);
      queryClient.setQueryData(authQueryKeys.me, response.user);
      toast.success("ورود موفق بود.");

      const destination = isSafeNextPath(next)
        ? next
        : getDashboardPathForAccountType(response.user.account_type);
      router.replace(destination);
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useSetup2faMutation() {
  return useMutation({
    mutationFn: () => authService.setup2fa(),
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useConfirm2faMutation() {
  return useMutation({
    mutationFn: (payload: TwoFactorConfirmPayload) => authService.confirm2fa(payload),
    onSuccess: () => toast.success("تأیید دومرحله‌ای فعال شد."),
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useDisable2faMutation() {
  return useMutation({
    mutationFn: (payload: TwoFactorDisablePayload) => authService.disable2fa(payload),
    onSuccess: () => toast.success("تأیید دومرحله‌ای غیرفعال شد."),
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useRegisterMutation() {
  const router = useRouter();

  return useMutation({
    mutationFn: (payload: RegisterPayload) => authService.register(payload),
    onSuccess: (response) => {
      toast.success("ثبت‌نام انجام شد. ایمیل خود را تأیید کنید.");
      const params = new URLSearchParams({ email: response.user.email });
      if (response.debug_verification_token) {
        params.set("token", response.debug_verification_token);
      }
      router.replace(`${authRoutes.verifyEmail}?${params.toString()}`);
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useVerifyEmailMutation() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (payload: VerifyEmailPayload) => authService.verifyEmail(payload),
    onSuccess: (response) => {
      queryClient.setQueryData(authQueryKeys.me, response.user);
      toast.success("ایمیل تأیید شد.");

      if (tokenStore.hasSession()) {
        router.replace(getDashboardPathForAccountType(response.user.account_type));
        return;
      }

      router.replace(authRoutes.login);
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useResendVerificationMutation() {
  return useMutation({
    mutationFn: (email: string) => authService.resendVerification(email),
    onSuccess: () => {
      toast.success("در صورت معتبر بودن ایمیل، لینک تأیید ارسال شد.");
    },
  });
}

export function useForgotPasswordMutation() {
  return useMutation({
    mutationFn: (payload: PasswordResetRequestPayload) => authService.requestPasswordReset(payload),
    onSuccess: () => {
      toast.success("اگر حسابی با این ایمیل وجود داشته باشد، لینک بازیابی ارسال می‌شود.");
    },
  });
}

export function useResetPasswordMutation() {
  const router = useRouter();

  return useMutation({
    mutationFn: (payload: PasswordResetConfirmPayload) => authService.confirmPasswordReset(payload),
    onSuccess: () => {
      toast.success("رمز عبور به‌روزرسانی شد.");
      router.replace(authRoutes.login);
    },
  });
}

export function useLogoutMutation() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async () => {
      try {
        await authService.logout({});
      } catch (error) {
        if (!(error instanceof ApiError && (error.status === 401 || error.status === 403))) {
          throw error;
        }
      }
    },
    onSettled: async () => {
      authService.clearClientSession();
      await queryClient.cancelQueries();
      queryClient.clear();
      toast.success("از حساب خارج شدید.");
      router.replace(authRoutes.login);
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useSessionsQuery(enabled = true) {
  return useQuery({
    queryKey: authQueryKeys.sessions,
    enabled: enabled && tokenStore.hasSession(),
    queryFn: () => authService.listSessions(),
  });
}

export function useRevokeSessionMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (sessionId: number) => authService.revokeSession(sessionId),
    onSuccess: async () => {
      toast.success("نشست لغو شد.");
      await queryClient.invalidateQueries({ queryKey: authQueryKeys.sessions });
    },
  });
}

export function useLogoutAllMutation() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: () => authService.logoutAll(),
    onSuccess: async () => {
      authService.clearClientSession();
      await queryClient.cancelQueries();
      queryClient.clear();
      toast.success("از همه دستگاه‌ها خارج شدید.");
      router.replace(authRoutes.login);
    },
  });
}
