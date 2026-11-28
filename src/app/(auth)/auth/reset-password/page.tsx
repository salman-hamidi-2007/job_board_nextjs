import type { Metadata } from "next";
import { Suspense } from "react";

import { AuthCard } from "@/components/layouts/auth-card";
import { LoadingState } from "@/components/feedback/loading-state";
import { GuestOnly } from "@/features/auth/components/guest-only";
import { ResetPasswordForm } from "@/features/auth/components/reset-password-form";

export const metadata: Metadata = {
  title: "تنظیم رمز عبور جدید",
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage() {
  return (
    <GuestOnly>
      <AuthCard title="تنظیم رمز عبور جدید" description="توکن بازیابی و رمز جدید را وارد کنید.">
        <Suspense fallback={<LoadingState label="در حال آماده‌سازی فرم..." />}>
          <ResetPasswordForm />
        </Suspense>
      </AuthCard>
    </GuestOnly>
  );
}
