import type { Metadata } from "next";

import { AdminCompaniesPanel } from "@/features/administration/components/admin-companies-panel";

export const metadata: Metadata = {
  title: "تأیید شرکت",
  robots: { index: false, follow: false },
};

export default function AdminVerificationsPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">صف تأیید شرکت</h2>
        <p className="text-sm text-muted-foreground">شرکت‌های در انتظار بررسی را رسیدگی کنید.</p>
      </div>
      <AdminCompaniesPanel verificationsOnly />
    </div>
  );
}
