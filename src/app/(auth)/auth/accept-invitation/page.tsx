import type { Metadata } from "next";
import { Suspense } from "react";

import { AuthCard } from "@/components/layouts/auth-card";
import { LoadingState } from "@/components/feedback/loading-state";
import { AcceptInvitationForm } from "@/features/organization/components/accept-invitation-form";

export const metadata: Metadata = {
  title: "پذیرش دعوت سازمان",
  robots: { index: false, follow: false },
};

export default function AcceptInvitationPage() {
  return (
    <AuthCard title="پذیرش دعوت سازمان" description="توکن دعوت را وارد کنید تا به شرکت ملحق شوید.">
      <Suspense fallback={<LoadingState label="در حال آماده‌سازی فرم..." />}>
        <AcceptInvitationForm />
      </Suspense>
    </AuthCard>
  );
}
