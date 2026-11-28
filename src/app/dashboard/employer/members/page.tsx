import type { Metadata } from "next";

import { EmployerMembersPanel } from "@/features/companies/components/employer-members-panel";

export const metadata: Metadata = {
  title: "اعضا",
  robots: { index: false, follow: false },
};

export default function EmployerMembersPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">اعضای شرکت</h2>
        <p className="text-sm text-muted-foreground">نقش‌ها و دسترسی اعضای سازمان.</p>
      </div>
      <EmployerMembersPanel />
    </div>
  );
}
