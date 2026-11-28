"use client";

import Link from "next/link";

import { PageHeader } from "@/components/layouts/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { dashboardRoutes } from "@/constants/routes";
import { useEmployerApplicationsBundle } from "@/features/applications/hooks/use-employer-applications";
import { companyStatusLabels, memberRoleLabels } from "@/features/companies/utils/labels";
import { useCompanyOpportunitiesQuery } from "@/features/opportunities/hooks/use-employer-opportunities";
import { CompanySwitcher } from "@/features/organization/components/company-switcher";
import { useCompanyWorkspace } from "@/features/organization/context/company-workspace";
import { useUnreadCountQuery } from "@/features/notifications/hooks/use-notifications";

export function OrganizationOverview() {
  const workspace = useCompanyWorkspace();
  const company = workspace.activeCompany;
  const opportunitiesQuery = useCompanyOpportunitiesQuery(company?.id ?? 0, Boolean(company));
  const applicationsBundle = useEmployerApplicationsBundle();
  const unreadQuery = useUnreadCountQuery();

  if (!company) {
    return null;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={company.name}
        description={`فضای مدیریت سازمان${workspace.role ? ` · نقش شما: ${memberRoleLabels[workspace.role]}` : ""}`}
        actions={
          <>
            <CompanySwitcher />
            <Badge>{companyStatusLabels[company.status]}</Badge>
          </>
        }
      />

      <div className="flex flex-wrap gap-2">
        <Button asChild size="sm">
          <Link href={dashboardRoutes.organization.members}>اعضا</Link>
        </Button>
        <Button asChild size="sm" variant="outline">
          <Link href={dashboardRoutes.organization.opportunities}>فرصت‌ها</Link>
        </Button>
        <Button asChild size="sm" variant="outline">
          <Link href={dashboardRoutes.organization.applications}>متقاضیان</Link>
        </Button>
        <Button asChild size="sm" variant="ghost">
          <Link href={dashboardRoutes.employer.root}>داشبورد کارفرما</Link>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          title="فرصت‌ها"
          value={(opportunitiesQuery.data ?? []).length}
          href={dashboardRoutes.organization.opportunities}
        />
        <StatCard
          title="متقاضیان"
          value={applicationsBundle.applications.length}
          href={dashboardRoutes.organization.applications}
        />
        <StatCard
          title="اعلان‌های خوانده‌نشده"
          value={unreadQuery.data?.unread ?? 0}
          href={dashboardRoutes.organization.notifications}
        />
      </div>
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
