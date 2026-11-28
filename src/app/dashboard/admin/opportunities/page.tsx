import type { Metadata } from "next";

import { AdminOpportunitiesPanel } from "@/features/administration/components/admin-opportunities-panel";

export const metadata: Metadata = {
  title: "فرصت‌ها",
  robots: { index: false, follow: false },
};

export default function AdminOpportunitiesPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">فرصت‌ها</h2>
        <p className="text-sm text-muted-foreground">تأیید یا رد فرصت‌های ارسالی.</p>
      </div>
      <AdminOpportunitiesPanel />
    </div>
  );
}
