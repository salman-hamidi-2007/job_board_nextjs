import type { Metadata } from "next";

import { EmployerInvitationsPanel } from "@/features/companies/components/employer-invitations-panel";

export const metadata: Metadata = {
  title: "دعوت‌نامه‌ها",
  robots: { index: false, follow: false },
};

export default function EmployerInvitationsPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">دعوت‌نامه‌ها</h2>
        <p className="text-sm text-muted-foreground">دعوت اعضای جدید به شرکت.</p>
      </div>
      <EmployerInvitationsPanel />
    </div>
  );
}
