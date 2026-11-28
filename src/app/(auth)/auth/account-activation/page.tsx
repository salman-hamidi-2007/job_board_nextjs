import type { Metadata } from "next";
import Link from "next/link";

import { AuthCard } from "@/components/layouts/auth-card";
import { Button } from "@/components/ui/button";
import { authRoutes } from "@/constants/routes";

export const metadata: Metadata = {
  title: "فعال‌سازی حساب",
  robots: { index: false, follow: false },
};

export default function AccountActivationPage() {
  return (
    <AuthCard
      title="فعال‌سازی حساب"
      description="اگر Backend وضعیت‌های فعال‌سازی جداگانه داشته باشد، این مسیر برای UX نگه داشته شده است."
    >
      <div className="space-y-4 text-sm text-muted-foreground">
        <p>فعلاً تأیید ایمیل از مسیر «تأیید ایمیل» انجام می‌شود.</p>
        <Button asChild variant="outline" className="w-full">
          <Link href={authRoutes.verifyEmail}>رفتن به تأیید ایمیل</Link>
        </Button>
      </div>
    </AuthCard>
  );
}
