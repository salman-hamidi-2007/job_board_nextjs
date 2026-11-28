import type { Metadata } from "next";
import { Suspense } from "react";

import { AuthCard } from "@/components/layouts/auth-card";
import { LoadingState } from "@/components/feedback/loading-state";
import { VerifyEmailForm } from "@/features/auth/components/verify-email-form";

export const metadata: Metadata = {
  title: "تأیید ایمیل",
  robots: { index: false, follow: false },
};

export default function VerifyEmailPage() {
  return (
    <AuthCard
      title="تأیید ایمیل"
      description="توکن ارسال‌شده به ایمیل را وارد کنید یا درخواست ارسال مجدد بدهید."
    >
      <Suspense fallback={<LoadingState label="در حال آماده‌سازی فرم..." />}>
        <VerifyEmailForm />
      </Suspense>
    </AuthCard>
  );
}
