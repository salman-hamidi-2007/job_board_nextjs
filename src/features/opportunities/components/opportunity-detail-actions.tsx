"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { authRoutes, dashboardRoutes } from "@/constants/routes";
import { ApplyDialog } from "@/features/applications/components/apply-dialog";
import { useCurrentUser } from "@/features/auth/hooks/use-auth";
import { SaveOpportunityButton } from "@/features/opportunities/components/save-opportunity-button";
import { ReportDialog } from "@/features/reports/components/report-dialog";
import { tokenStore } from "@/lib/api/token-store";

interface OpportunityDetailActionsProps {
  opportunityId: number;
  opportunityTitle: string;
  loginNextPath: string;
}

export function OpportunityDetailActions({
  opportunityId,
  opportunityTitle,
  loginNextPath,
}: OpportunityDetailActionsProps) {
  const hasSession = tokenStore.hasSession();
  const { data: user, isLoading } = useCurrentUser(hasSession);

  if (isLoading) {
    return (
      <div className="grid gap-2">
        <Button disabled size="lg">
          در حال بررسی نشست...
        </Button>
      </div>
    );
  }

  if (user?.account_type === "intern") {
    return (
      <div className="grid gap-2">
        <ApplyDialog opportunityId={opportunityId} opportunityTitle={opportunityTitle} />
        <SaveOpportunityButton opportunityId={opportunityId} />
        <ReportDialog
          targetType="opportunity"
          targetId={String(opportunityId)}
          loginNextPath={loginNextPath}
        />
        <Button asChild variant="ghost">
          <Link href={dashboardRoutes.intern.applications}>درخواست‌های من</Link>
        </Button>
      </div>
    );
  }

  if (user) {
    return (
      <div className="grid gap-2 text-sm text-muted-foreground">
        <p>ارسال درخواست فقط برای حساب کارآموز فعال است.</p>
        <ReportDialog
          targetType="opportunity"
          targetId={String(opportunityId)}
          loginNextPath={loginNextPath}
        />
        <Button asChild variant="outline">
          <Link href={dashboardRoutes.employer.root}>رفتن به داشبورد</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-2">
      <Button asChild size="lg">
        <Link href={`${authRoutes.login}?next=${encodeURIComponent(loginNextPath)}`}>
          ورود برای ارسال درخواست
        </Link>
      </Button>
      <Button asChild size="lg" variant="outline">
        <Link href={authRoutes.register}>ساخت حساب و ذخیره فرصت</Link>
      </Button>
      <ReportDialog
        targetType="opportunity"
        targetId={String(opportunityId)}
        loginNextPath={loginNextPath}
      />
    </div>
  );
}
