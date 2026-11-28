import type { Metadata } from "next";

import { AuthCard } from "@/components/layouts/auth-card";
import { TwoFactorSetupForm } from "@/features/auth/components/two-factor-setup-form";

export const metadata: Metadata = {
  title: "راه‌اندازی 2FA",
  robots: { index: false, follow: false },
};

export default function TwoFactorSetupPage() {
  return (
    <AuthCard title="راه‌اندازی 2FA" description="TOTP را با اپ Authenticator فعال کنید.">
      <TwoFactorSetupForm />
    </AuthCard>
  );
}
