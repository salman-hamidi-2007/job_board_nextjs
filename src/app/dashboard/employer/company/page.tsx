import type { Metadata } from "next";

import { EmployerCompanyPanel } from "@/features/companies/components/employer-company-panel";

export const metadata: Metadata = {
  title: "شرکت",
  robots: { index: false, follow: false },
};

export default function EmployerCompanyPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">شرکت</h2>
        <p className="text-sm text-muted-foreground">مدیریت اطلاعات شرکت و ارسال برای تأیید.</p>
      </div>
      <EmployerCompanyPanel />
    </div>
  );
}
