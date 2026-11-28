import type { Metadata } from "next";

import { EmployerApplicationsPanel } from "@/features/applications/components/employer-applications-panel";

export const metadata: Metadata = {
  title: "متقاضیان",
  robots: { index: false, follow: false },
};

export default function EmployerApplicationsPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">متقاضیان</h2>
        <p className="text-sm text-muted-foreground">بررسی و تغییر وضعیت درخواست‌ها.</p>
      </div>
      <EmployerApplicationsPanel />
    </div>
  );
}
