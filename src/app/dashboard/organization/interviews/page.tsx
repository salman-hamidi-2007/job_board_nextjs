import type { Metadata } from "next";

import { EmployerInterviewsPanel } from "@/features/applications/components/employer-interviews-panel";
import { dashboardRoutes } from "@/constants/routes";

export const metadata: Metadata = {
  title: "مصاحبه‌های سازمان",
  robots: { index: false, follow: false },
};

export default function OrganizationInterviewsPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">مصاحبه‌ها</h2>
        <p className="text-sm text-muted-foreground">مصاحبه‌های شرکت فعال.</p>
      </div>
      <EmployerInterviewsPanel detailBasePath={dashboardRoutes.organization.applications} />
    </div>
  );
}
