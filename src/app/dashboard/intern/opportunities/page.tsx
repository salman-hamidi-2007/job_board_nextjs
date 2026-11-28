import type { Metadata } from "next";

import { InternOpportunitiesPanel } from "@/features/opportunities/components/intern-opportunities-panel";

export const metadata: Metadata = {
  title: "فرصت‌ها",
  robots: { index: false, follow: false },
};

export default function InternOpportunitiesPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">فرصت‌ها</h2>
        <p className="text-sm text-muted-foreground">جستجو کنید، ذخیره کنید و درخواست بفرستید.</p>
      </div>
      <InternOpportunitiesPanel />
    </div>
  );
}
