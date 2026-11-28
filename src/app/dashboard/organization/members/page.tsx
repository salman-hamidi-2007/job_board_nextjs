import type { Metadata } from "next";

import { EmployerMembersPanel } from "@/features/companies/components/employer-members-panel";

export const metadata: Metadata = {
  title: "اعضای سازمان",
  robots: { index: false, follow: false },
};

export default function OrganizationMembersPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">اعضا</h2>
        <p className="text-sm text-muted-foreground">مدیریت اعضا در محدوده شرکت فعال.</p>
      </div>
      <EmployerMembersPanel />
    </div>
  );
}
