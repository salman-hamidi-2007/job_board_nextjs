"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useEffect, type ReactNode } from "react";

import { authQueryKeys } from "@/features/auth/hooks/use-auth";
import { authService } from "@/features/auth/services/auth.service";
import { ensureCsrfToken } from "@/lib/api/csrf";
import { clearSessionFlagCookie, setSessionFlagCookie } from "@/lib/api/session-cookie";
import { tokenStore } from "@/lib/api/token-store";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const queryClient = useQueryClient();

  useEffect(() => {
    let cancelled = false;

    async function restoreSession() {
      try {
        const access = tokenStore.getAccessToken();
        const hasUxSession = tokenStore.hasSession();

        if (!access && !hasUxSession) {
          clearSessionFlagCookie();
          return;
        }

        if (!access) {
          await ensureCsrfToken();
          const tokens = await authService.refresh();
          if (!tokens.access) {
            throw new Error("Refresh did not return access token");
          }
          authService.persistSession({ access: tokens.access });
        }

        const user = await authService.me();
        if (!cancelled) {
          setSessionFlagCookie(user.account_type);
          queryClient.setQueryData(authQueryKeys.me, user);
        }
      } catch {
        authService.clearClientSession();
        if (!cancelled) {
          queryClient.removeQueries({ queryKey: authQueryKeys.me });
        }
      }
    }

    void restoreSession();

    return () => {
      cancelled = true;
    };
  }, [queryClient]);

  return children;
}
