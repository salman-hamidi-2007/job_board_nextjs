import type { Metadata } from "next";

import { AdminMatchingPanel } from "@/features/administration/components/admin-matching-panel";

export const metadata: Metadata = {
  title: "تطبیق",
  robots: { index: false, follow: false },
};

export default function AdminMatchingPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">تطبیق</h2>
        <p className="text-sm text-muted-foreground">پیکربندی وزن‌ها و اجرای مجدد موتور تطبیق.</p>
      </div>
      <AdminMatchingPanel />
    </div>
  );
}
