"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

import { LoadingState } from "@/components/feedback/loading-state";
import { useCurrentUser } from "@/features/auth/hooks/use-auth";
import { getDashboardPathForAccountType } from "@/features/auth/utils/dashboard-path";
import { useIsClient } from "@/lib/hooks/use-is-client";
import { tokenStore } from "@/lib/api/token-store";

interface GuestOnlyProps {
  children: ReactNode;
}

export function GuestOnly({ children }: GuestOnlyProps) {
  const router = useRouter();
  const isClient = useIsClient();
  const hasSession = isClient && tokenStore.hasSession();
  const { data: user, isLoading } = useCurrentUser(hasSession);

  useEffect(() => {
    if (user) {
      router.replace(getDashboardPathForAccountType(user.account_type));
    }
  }, [router, user]);

  // Keep SSR/hydration markup stable — only redirect after mount.
  if (!isClient) {
    return children;
  }

  if (hasSession && (isLoading || user)) {
    return <LoadingState label="در حال هدایت به داشبورد..." />;
  }

  return children;
}
