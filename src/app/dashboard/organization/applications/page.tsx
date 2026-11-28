import type { Metadata } from "next";

import { EmployerApplicationsPanel } from "@/features/applications/components/employer-applications-panel";
import { dashboardRoutes } from "@/constants/routes";

export const metadata: Metadata = {
  title: "متقاضیان سازمان",
  robots: { index: false, follow: false },
};

export default function OrganizationApplicationsPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">متقاضیان</h2>
        <p className="text-sm text-muted-foreground">درخواست‌های فرصت‌های شرکت فعال.</p>
      </div>
      <EmployerApplicationsPanel detailBasePath={dashboardRoutes.organization.applications} />
    </div>
  );
}
