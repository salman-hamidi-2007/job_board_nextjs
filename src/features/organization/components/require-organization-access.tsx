"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

import { EmptyState } from "@/components/feedback/empty-state";
import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { Button } from "@/components/ui/button";
import { dashboardRoutes } from "@/constants/routes";
import { useCompanyWorkspace } from "@/features/organization/context/company-workspace";
import { getErrorMessage } from "@/lib/api/errors";
import Link from "next/link";

interface RequireOrganizationAccessProps {
  children: ReactNode;
  requireManager?: boolean;
}

export function RequireOrganizationAccess({
  children,
  requireManager = false,
}: RequireOrganizationAccessProps) {
  const router = useRouter();
  const workspace = useCompanyWorkspace();

  useEffect(() => {
    if (workspace.isLoading) {
      return;
    }
    if (workspace.companies.length === 0) {
      router.replace(dashboardRoutes.employer.company);
    }
  }, [router, workspace.companies.length, workspace.isLoading]);

  if (workspace.isLoading) {
    return <LoadingState label="در حال بارگذاری فضای سازمان..." />;
  }

  if (workspace.error) {
    return <ErrorState description={getErrorMessage(workspace.error)} />;
  }

  if (!workspace.activeCompany) {
    return (
      <EmptyState
        title="عضویت سازمانی یافت نشد"
        description="ابتدا در داشبورد کارفرما یک شرکت بسازید یا دعوت را بپذیرید."
        action={
          <Button asChild variant="outline">
            <Link href={dashboardRoutes.employer.company}>رفتن به شرکت</Link>
          </Button>
        }
      />
    );
  }

  if (requireManager && !workspace.canManageMembers) {
    return (
      <EmptyState title="دسترسی محدود" description="این بخش فقط برای مدیران سازمان در دسترس است." />
    );
  }

  return children;
}
