import type { Metadata } from "next";

import { EmployerInterviewsPanel } from "@/features/applications/components/employer-interviews-panel";

export const metadata: Metadata = {
  title: "مصاحبه‌ها",
  robots: { index: false, follow: false },
};

export default function EmployerInterviewsPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">مصاحبه‌ها</h2>
        <p className="text-sm text-muted-foreground">جمع‌بندی مصاحبه‌های زمان‌بندی‌شده.</p>
      </div>
      <EmployerInterviewsPanel />
    </div>
  );
}
