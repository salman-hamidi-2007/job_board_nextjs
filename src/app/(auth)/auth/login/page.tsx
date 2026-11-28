import type { Metadata } from "next";
import { Suspense } from "react";

import { AuthCard } from "@/components/layouts/auth-card";
import { LoadingState } from "@/components/feedback/loading-state";
import { GuestOnly } from "@/features/auth/components/guest-only";
import { LoginForm } from "@/features/auth/components/login-form";

export const metadata: Metadata = {
  title: "ورود",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <GuestOnly>
      <AuthCard title="ورود" description="با ایمیل و رمز عبور وارد حساب InternMatch شوید.">
        <Suspense fallback={<LoadingState label="در حال آماده‌سازی فرم..." />}>
          <LoginForm />
        </Suspense>
      </AuthCard>
    </GuestOnly>
  );
}
