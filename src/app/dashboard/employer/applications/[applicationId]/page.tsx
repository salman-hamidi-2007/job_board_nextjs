"use client";

import { use } from "react";

import { EmployerApplicationDetail } from "@/features/applications/components/employer-application-detail";

interface EmployerApplicationDetailPageProps {
  params: Promise<{ applicationId: string }>;
}

export default function EmployerApplicationDetailPage({
  params,
}: EmployerApplicationDetailPageProps) {
  const { applicationId } = use(params);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">جزئیات متقاضی</h2>
        <p className="text-sm text-muted-foreground">یادداشت، مصاحبه و تاریخچه وضعیت.</p>
      </div>
      <EmployerApplicationDetail applicationId={Number(applicationId)} />
    </div>
  );
}
