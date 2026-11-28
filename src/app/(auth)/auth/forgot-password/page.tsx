import type { Metadata } from "next";

import { AuthCard } from "@/components/layouts/auth-card";
import { GuestOnly } from "@/features/auth/components/guest-only";
import { ForgotPasswordForm } from "@/features/auth/components/forgot-password-form";

export const metadata: Metadata = {
  title: "بازیابی رمز عبور",
  robots: { index: false, follow: false },
};

export default function ForgotPasswordPage() {
  return (
    <GuestOnly>
      <AuthCard
        title="بازیابی رمز عبور"
        description="ایمیل حساب را وارد کنید تا لینک بازیابی ارسال شود."
      >
        <ForgotPasswordForm />
      </AuthCard>
    </GuestOnly>
  );
}
