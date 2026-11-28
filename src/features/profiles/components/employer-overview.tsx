"use client";

import Link from "next/link";

import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { PageHeader } from "@/components/layouts/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { dashboardRoutes } from "@/constants/routes";
import { useEmployerApplicationsBundle } from "@/features/applications/hooks/use-employer-applications";
import { companyStatusLabels } from "@/features/companies/utils/labels";
import { useCompanyOpportunitiesQuery } from "@/features/opportunities/hooks/use-employer-opportunities";
import { useActiveCompany } from "@/features/organization/context/company-workspace";
import { useEmployerProfileQuery } from "@/features/profiles/hooks/use-employer-profile";
import { useUnreadCountQuery } from "@/features/notifications/hooks/use-notifications";
import { getErrorMessage } from "@/lib/api/errors";

export function EmployerOverview() {
  const profileQuery = useEmployerProfileQuery();
  const { company, isLoading: companyLoading } = useActiveCompany();
  const opportunitiesQuery = useCompanyOpportunitiesQuery(company?.id ?? 0, Boolean(company));
  const applicationsBundle = useEmployerApplicationsBundle();
  const unreadQuery = useUnreadCountQuery();

  if (profileQuery.isLoading || companyLoading) {
    return <LoadingState />;
  }

  if (profileQuery.isError || !profileQuery.data) {
    return <ErrorState description={getErrorMessage(profileQuery.error)} />;
  }

  const profile = profileQuery.data;

  return (
    <div className="space-y-6">
      <PageHeader
        title={`سلام ${profile.first_name || "کارفرما"}`}
        description={profile.job_title || "پروفایل و شرکت را تکمیل کنید تا جذب نیرو را شروع کنید."}
        actions={
          <>
            <Button asChild size="sm">
              <Link href={dashboardRoutes.employer.profile}>پروفایل</Link>
            </Button>
            <Button asChild size="sm" variant="outline">
              <Link href={dashboardRoutes.employer.company}>شرکت</Link>
            </Button>
            <Button asChild size="sm" variant="outline">
              <Link href={dashboardRoutes.employer.opportunities}>فرصت‌ها</Link>
            </Button>
            {company ? (
              <Button asChild size="sm" variant="secondary">
                <Link href={dashboardRoutes.organization.root}>فضای سازمان</Link>
              </Button>
            ) : null}
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          title="فرصت‌ها"
          value={(opportunitiesQuery.data ?? []).length}
          href={dashboardRoutes.employer.opportunities}
        />
        <StatCard
          title="متقاضیان"
          value={applicationsBundle.applications.length}
          href={dashboardRoutes.employer.applications}
        />
        <StatCard
          title="اعلان‌های خوانده‌نشده"
          value={unreadQuery.data?.unread ?? 0}
          href={dashboardRoutes.employer.notifications}
        />
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">وضعیت شرکت</CardTitle>
          <Button asChild variant="ghost" size="sm">
            <Link href={dashboardRoutes.employer.company}>مدیریت</Link>
          </Button>
        </CardHeader>
        <CardContent>
          {!company ? (
            <p className="text-sm text-muted-foreground">هنوز شرکتی نساخته‌اید.</p>
          ) : (
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="font-bold">{company.name}</span>
              <Badge>{companyStatusLabels[company.status]}</Badge>
              <span className="text-muted-foreground">
                {company.can_publish_opportunities
                  ? "مجاز به انتشار فرصت"
                  : "در انتظار تأیید برای انتشار"}
              </span>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({ title, value, href }: { title: string; value: number; href: string }) {
  return (
    <Card className="bg-card">
      <CardHeader className="pb-2">
        <CardDescription>{title}</CardDescription>
        <CardTitle className="text-3xl font-black tabular-nums text-navy">
          {value.toLocaleString("fa-IR")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Button asChild variant="ghost" size="sm" className="px-0 text-primary">
          <Link href={href}>مشاهده</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
