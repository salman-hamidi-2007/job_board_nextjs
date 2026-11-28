import type { Metadata } from "next";

import { EmployerInvitationsPanel } from "@/features/companies/components/employer-invitations-panel";
import { RequireOrganizationAccess } from "@/features/organization/components/require-organization-access";

export const metadata: Metadata = {
  title: "دعوت‌نامه‌های سازمان",
  robots: { index: false, follow: false },
};

export default function OrganizationInvitationsPage() {
  return (
    <RequireOrganizationAccess requireManager>
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-black tracking-tight">دعوت‌نامه‌ها</h2>
          <p className="text-sm text-muted-foreground">دعوت اعضا فقط برای مدیران سازمان.</p>
        </div>
        <EmployerInvitationsPanel />
      </div>
    </RequireOrganizationAccess>
  );
}
