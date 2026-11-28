import type { Metadata } from "next";

import { SavedOpportunitiesPanel } from "@/features/opportunities/components/saved-opportunities-panel";

export const metadata: Metadata = {
  title: "ذخیره‌شده‌ها",
  robots: { index: false, follow: false },
};

export default function InternSavedPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">فرصت‌های ذخیره‌شده</h2>
        <p className="text-sm text-muted-foreground">فرصت‌هایی که برای بعد ذخیره کرده‌اید.</p>
      </div>
      <SavedOpportunitiesPanel />
    </div>
  );
}
