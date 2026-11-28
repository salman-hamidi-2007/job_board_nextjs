import type { Metadata } from "next";

import { AdminCompaniesPanel } from "@/features/administration/components/admin-companies-panel";

export const metadata: Metadata = {
  title: "شرکت‌ها",
  robots: { index: false, follow: false },
};

export default function AdminCompaniesPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">شرکت‌ها</h2>
        <p className="text-sm text-muted-foreground">بررسی، تأیید و تعلیق شرکت‌ها.</p>
      </div>
      <AdminCompaniesPanel />
    </div>
  );
}
