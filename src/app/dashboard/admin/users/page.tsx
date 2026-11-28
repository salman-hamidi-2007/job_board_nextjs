import type { Metadata } from "next";

import { AdminUsersPanel } from "@/features/administration/components/admin-users-panel";

export const metadata: Metadata = {
  title: "کاربران",
  robots: { index: false, follow: false },
};

export default function AdminUsersPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">کاربران</h2>
        <p className="text-sm text-muted-foreground">مدیریت وضعیت حساب کاربران پلتفرم.</p>
      </div>
      <AdminUsersPanel />
    </div>
  );
}
