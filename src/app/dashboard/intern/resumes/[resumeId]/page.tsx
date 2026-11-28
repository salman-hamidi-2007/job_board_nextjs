"use client";

import { use } from "react";

import { ResumeEditor } from "@/features/resumes/components/resume-editor";

interface InternResumeDetailPageProps {
  params: Promise<{ resumeId: string }>;
}

export default function InternResumeDetailPage({ params }: InternResumeDetailPageProps) {
  const { resumeId } = use(params);
  const id = Number(resumeId);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">ویرایش رزومه</h2>
        <p className="text-sm text-muted-foreground">
          جزئیات، تحصیلات، سوابق و پروژه‌ها را تکمیل کنید.
        </p>
      </div>
      <ResumeEditor resumeId={id} />
    </div>
  );
}
