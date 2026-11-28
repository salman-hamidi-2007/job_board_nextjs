import type { Metadata } from "next";

import { AdminReportsPanel } from "@/features/administration/components/admin-reports-panel";

export const metadata: Metadata = {
  title: "گزارش‌ها",
  robots: { index: false, follow: false },
};

export default function AdminReportsPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">گزارش‌ها</h2>
        <p className="text-sm text-muted-foreground">رسیدگی به گزارش‌های کاربران.</p>
      </div>
      <AdminReportsPanel />
    </div>
  );
}
