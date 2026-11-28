"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { authRoutes } from "@/constants/routes";
import { useCurrentUser, useLogoutMutation } from "@/features/auth/hooks/use-auth";
import { getDashboardPathForAccountType } from "@/features/auth/utils/dashboard-path";
import { tokenStore } from "@/lib/api/token-store";
import { useIsClient } from "@/lib/hooks/use-is-client";

export function SiteHeaderAuth() {
  const isClient = useIsClient();
  const hasSession = isClient && tokenStore.hasSession();
  const { data: user } = useCurrentUser(hasSession);
  const logoutMutation = useLogoutMutation();

  // SSR + first hydration always show guest CTAs to avoid mismatch.
  if (!isClient || !user) {
    return (
      <>
        <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
          <Link href={authRoutes.login}>ورود</Link>
        </Button>
        <Button asChild size="sm">
          <Link href={authRoutes.register}>ثبت‌نام</Link>
        </Button>
      </>
    );
  }

  return (
    <>
      <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
        <Link href={getDashboardPathForAccountType(user.account_type)}>داشبورد</Link>
      </Button>
      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled={logoutMutation.isPending}
        onClick={() => logoutMutation.mutate()}
      >
        خروج
      </Button>
    </>
  );
}
