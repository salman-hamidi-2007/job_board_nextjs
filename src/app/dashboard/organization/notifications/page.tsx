import type { Metadata } from "next";

import { NotificationsPanel } from "@/features/notifications/components/notifications-panel";

export const metadata: Metadata = {
  title: "اعلان‌های سازمان",
  robots: { index: false, follow: false },
};

export default function OrganizationNotificationsPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">اعلان‌ها</h2>
        <p className="text-sm text-muted-foreground">پیام‌ها و تنظیمات اطلاع‌رسانی.</p>
      </div>
      <NotificationsPanel />
    </div>
  );
}
