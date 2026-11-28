"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { systemRoutes } from "@/constants/routes";
import { isAdminForbidden, useAdminAccessQuery } from "@/features/administration/hooks/use-admin";
import { getErrorMessage } from "@/lib/api/errors";
import { tokenStore } from "@/lib/api/token-store";

interface RequireSuperAdminProps {
  children: ReactNode;
}

export function RequireSuperAdmin({ children }: RequireSuperAdminProps) {
  const router = useRouter();
  const hasSession = tokenStore.hasSession();
  const accessQuery = useAdminAccessQuery(hasSession);

  useEffect(() => {
    if (accessQuery.isLoading) {
      return;
    }
    if (accessQuery.isError && isAdminForbidden(accessQuery.error)) {
      router.replace(systemRoutes.forbidden);
    }
  }, [accessQuery.error, accessQuery.isError, accessQuery.isLoading, router]);

  if (accessQuery.isLoading) {
    return <LoadingState label="در حال بررسی دسترسی مدیر..." />;
  }

  if (accessQuery.isError) {
    if (isAdminForbidden(accessQuery.error)) {
      return <LoadingState label="در حال انتقال..." />;
    }
    return <ErrorState description={getErrorMessage(accessQuery.error)} />;
  }

  return children;
}
