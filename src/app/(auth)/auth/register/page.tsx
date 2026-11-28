import type { Metadata } from "next";

import { AuthCard } from "@/components/layouts/auth-card";
import { GuestOnly } from "@/features/auth/components/guest-only";
import { RegisterForm } from "@/features/auth/components/register-form";

export const metadata: Metadata = {
  title: "ثبت‌نام",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return (
    <GuestOnly>
      <AuthCard title="ثبت‌نام" description="حساب کارآموز یا کارفرما بسازید و ایمیل را تأیید کنید.">
        <RegisterForm />
      </AuthCard>
    </GuestOnly>
  );
}
