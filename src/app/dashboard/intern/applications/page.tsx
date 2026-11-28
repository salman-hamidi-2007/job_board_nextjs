import type { Metadata } from "next";

import { ApplicationsPanel } from "@/features/applications/components/applications-panel";

export const metadata: Metadata = {
  title: "درخواست‌ها",
  robots: { index: false, follow: false },
};

export default function InternApplicationsPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">درخواست‌ها</h2>
        <p className="text-sm text-muted-foreground">وضعیت درخواست‌های ارسال‌شده را پیگیری کنید.</p>
      </div>
      <ApplicationsPanel />
    </div>
  );
}
