import type { Metadata } from "next";

import { AdminSettingsPanel } from "@/features/administration/components/admin-settings-panel";

export const metadata: Metadata = {
  title: "تنظیمات",
  robots: { index: false, follow: false },
};

export default function AdminSettingsPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">تنظیمات سیستم</h2>
        <p className="text-sm text-muted-foreground">
          تنظیمات matching و مشاهده tunables امنیتی/قابلیت‌ها.
        </p>
      </div>
      <AdminSettingsPanel />
    </div>
  );
}
