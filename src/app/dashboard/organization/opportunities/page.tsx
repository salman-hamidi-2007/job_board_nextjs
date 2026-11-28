import type { Metadata } from "next";

import { EmployerOpportunitiesPanel } from "@/features/opportunities/components/employer-opportunities-panel";

export const metadata: Metadata = {
  title: "فرصت‌های سازمان",
  robots: { index: false, follow: false },
};

export default function OrganizationOpportunitiesPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">فرصت‌ها</h2>
        <p className="text-sm text-muted-foreground">آگهی‌های شرکت فعال.</p>
      </div>
      <EmployerOpportunitiesPanel />
    </div>
  );
}
