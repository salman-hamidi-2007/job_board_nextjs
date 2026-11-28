import type { Metadata } from "next";
import { Suspense } from "react";

import { AuthCard } from "@/components/layouts/auth-card";
import { LoadingState } from "@/components/feedback/loading-state";
import { TwoFactorVerifyForm } from "@/features/auth/components/two-factor-verify-form";

export const metadata: Metadata = {
  title: "احراز هویت دو مرحله‌ای",
  robots: { index: false, follow: false },
};

export default function TwoFactorPage() {
  return (
    <AuthCard
      title="احراز هویت دو مرحله‌ای"
      description="کد یک‌بارمصرف اپ Authenticator را وارد کنید."
    >
      <Suspense fallback={<LoadingState />}>
        <TwoFactorVerifyForm />
      </Suspense>
    </AuthCard>
  );
}
