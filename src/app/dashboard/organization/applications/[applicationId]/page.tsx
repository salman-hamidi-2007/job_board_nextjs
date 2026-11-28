"use client";

import { use } from "react";

import { EmployerApplicationDetail } from "@/features/applications/components/employer-application-detail";
import { dashboardRoutes } from "@/constants/routes";

interface OrganizationApplicationDetailPageProps {
  params: Promise<{ applicationId: string }>;
}

export default function OrganizationApplicationDetailPage({
  params,
}: OrganizationApplicationDetailPageProps) {
  const { applicationId } = use(params);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">جزئیات متقاضی</h2>
        <p className="text-sm text-muted-foreground">یادداشت، مصاحبه و تاریخچه در محدوده سازمان.</p>
      </div>
      <EmployerApplicationDetail
        applicationId={Number(applicationId)}
        backHref={dashboardRoutes.organization.applications}
      />
    </div>
  );
}
