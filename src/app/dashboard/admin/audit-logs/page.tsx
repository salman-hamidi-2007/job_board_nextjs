import type { Metadata } from "next";

import { AdminAuditLogsPanel } from "@/features/administration/components/admin-audit-logs-panel";

export const metadata: Metadata = {
  title: "لاگ‌ها",
  robots: { index: false, follow: false },
};

export default function AdminAuditLogsPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">لاگ‌های ممیزی</h2>
        <p className="text-sm text-muted-foreground">رویدادهای امنیتی و مدیریتی سیستم.</p>
      </div>
      <AdminAuditLogsPanel />
    </div>
  );
}
