"use client";

import { use } from "react";

import { ApplicationDetail } from "@/features/applications/components/application-detail";

interface InternApplicationDetailPageProps {
  params: Promise<{ applicationId: string }>;
}

export default function InternApplicationDetailPage({ params }: InternApplicationDetailPageProps) {
  const { applicationId } = use(params);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">جزئیات درخواست</h2>
        <p className="text-sm text-muted-foreground">وضعیت و تاریخچه تغییرات درخواست.</p>
      </div>
      <ApplicationDetail applicationId={Number(applicationId)} />
    </div>
  );
}
