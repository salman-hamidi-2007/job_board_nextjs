import type { Metadata } from "next";

import { EmployerOpportunitiesPanel } from "@/features/opportunities/components/employer-opportunities-panel";

export const metadata: Metadata = {
  title: "فرصت‌های شرکت",
  robots: { index: false, follow: false },
};

export default function EmployerOpportunitiesPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">فرصت‌ها</h2>
        <p className="text-sm text-muted-foreground">
          ایجاد، ارسال و انتشار فرصت‌های شغلی/کارآموزی.
        </p>
      </div>
      <EmployerOpportunitiesPanel />
    </div>
  );
}
