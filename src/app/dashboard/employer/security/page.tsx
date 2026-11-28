import type { Metadata } from "next";

import { SecuritySettings } from "@/features/auth/components/security-settings";

export const metadata: Metadata = {
  title: "امنیت حساب",
  robots: { index: false, follow: false },
};

export default function EmployerSecurityPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight text-foreground">امنیت</h2>
        <p className="text-sm text-muted-foreground">نشست‌ها و تنظیمات امنیتی حساب کارفرما.</p>
      </div>
      <SecuritySettings />
    </div>
  );
}
