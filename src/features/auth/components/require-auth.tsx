"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

import { LoadingState } from "@/components/feedback/loading-state";
import { authRoutes, systemRoutes } from "@/constants/routes";
import { useCurrentUser } from "@/features/auth/hooks/use-auth";
import { getDashboardPathForAccountType } from "@/features/auth/utils/dashboard-path";
import { useIsClient } from "@/lib/hooks/use-is-client";
import { tokenStore } from "@/lib/api/token-store";
import type { AccountType } from "@/types/api";

interface RequireAuthProps {
  children: ReactNode;
  allowedAccountTypes?: AccountType[];
}

export function RequireAuth({ children, allowedAccountTypes }: RequireAuthProps) {
  const router = useRouter();
  const isClient = useIsClient();
  const hasSession = isClient && tokenStore.hasSession();
  const { data: user, isLoading, isError } = useCurrentUser(hasSession);

  useEffect(() => {
    if (!isClient) {
      return;
    }

    if (!hasSession) {
      const next = `${window.location.pathname}${window.location.search}`;
      router.replace(`${authRoutes.login}?next=${encodeURIComponent(next)}`);
      return;
    }

    if (isError) {
      router.replace(authRoutes.login);
      return;
    }

    if (
      user &&
      allowedAccountTypes &&
      allowedAccountTypes.length > 0 &&
      !allowedAccountTypes.includes(user.account_type)
    ) {
      if (user.account_type === "intern" || user.account_type === "employer") {
        router.replace(getDashboardPathForAccountType(user.account_type));
        return;
      }
      router.replace(systemRoutes.forbidden);
    }
  }, [allowedAccountTypes, hasSession, isClient, isError, router, user]);

  if (!isClient || !hasSession || isLoading || !user) {
    return <LoadingState label="در حال بررسی نشست..." />;
  }

  if (allowedAccountTypes && !allowedAccountTypes.includes(user.account_type)) {
    return <LoadingState label="در حال هدایت..." />;
  }

  return children;
}
