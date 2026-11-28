"use client";

import Link from "next/link";

import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { PageHeader } from "@/components/layouts/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { dashboardRoutes } from "@/constants/routes";
import {
  useAdminCompaniesQuery,
  useAdminOpportunitiesQuery,
  useAdminOverviewQuery,
  useAdminReportsQuery,
  useAdminUsersQuery,
} from "@/features/administration/hooks/use-admin";
import { getErrorMessage } from "@/lib/api/errors";

export function AdminOverview() {
  const overviewQuery = useAdminOverviewQuery();
  const usersQuery = useAdminUsersQuery();
  const companiesQuery = useAdminCompaniesQuery();
  const opportunitiesQuery = useAdminOpportunitiesQuery();
  const reportsQuery = useAdminReportsQuery();

  const loading =
    overviewQuery.isLoading ||
    usersQuery.isLoading ||
    companiesQuery.isLoading ||
    opportunitiesQuery.isLoading ||
    reportsQuery.isLoading;

  if (loading) {
    return <LoadingState label="در حال بارگذاری نمای مدیریت..." />;
  }

  const error =
    usersQuery.error ?? companiesQuery.error ?? opportunitiesQuery.error ?? reportsQuery.error;
  if (error) {
    return <ErrorState description={getErrorMessage(error)} />;
  }

  const users = usersQuery.data ?? [];
  const companies = companiesQuery.data ?? [];
  const opportunities = opportunitiesQuery.data ?? [];
  const reports = reportsQuery.data ?? [];

  const pendingCompanies = companies.filter((item) => item.status === "pending_review").length;
  const pendingOpportunities = opportunities.filter(
    (item) => item.status === "pending_review",
  ).length;
  const openReports = reports.filter(
    (item) => item.status === "open" || item.status === "under_review",
  ).length;

  const overviewEntries = Object.entries(overviewQuery.data ?? {}).filter(
    ([, value]) => typeof value === "number" || typeof value === "string",
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="نمای کلی مدیریت"
        description="صف‌های بررسی، کاربران و گزارش‌های باز."
        actions={
          <>
            <Button asChild size="sm">
              <Link href={dashboardRoutes.admin.verifications}>تأیید شرکت‌ها</Link>
            </Button>
            <Button asChild size="sm" variant="outline">
              <Link href={dashboardRoutes.admin.opportunities}>فرصت‌ها</Link>
            </Button>
            <Button asChild size="sm" variant="outline">
              <Link href={dashboardRoutes.admin.reports}>گزارش‌ها</Link>
            </Button>
            <Button asChild size="sm" variant="ghost">
              <Link href={dashboardRoutes.admin.auditLogs}>لاگ‌ها</Link>
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="کاربران" value={users.length} href={dashboardRoutes.admin.users} />
        <StatCard
          title="شرکت در انتظار"
          value={pendingCompanies}
          href={dashboardRoutes.admin.verifications}
        />
        <StatCard
          title="فرصت در انتظار"
          value={pendingOpportunities}
          href={dashboardRoutes.admin.opportunities}
        />
        <StatCard title="گزارش باز" value={openReports} href={dashboardRoutes.admin.reports} />
      </div>

      {overviewEntries.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">آمار سرور</CardTitle>
            <CardDescription>مقادیر برگشتی از `/admin/overview/`</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {overviewEntries.map(([key, value]) => (
              <div
                key={key}
                className="rounded-[10px] border border-border/70 bg-surface-alt/60 px-3 py-2"
              >
                <p className="dir-ltr text-xs text-muted-foreground">{key}</p>
                <p className="text-lg font-bold">{String(value)}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}

function StatCard({ title, value, href }: { title: string; value: number; href: string }) {
  return (
    <Card className="bg-card">
      <CardHeader className="pb-2">
        <CardDescription>{title}</CardDescription>
        <CardTitle className="text-3xl font-black tabular-nums text-navy">{value}</CardTitle>
      </CardHeader>
      <CardContent>
        <Button asChild size="sm" variant="outline">
          <Link href={href}>مشاهده</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
