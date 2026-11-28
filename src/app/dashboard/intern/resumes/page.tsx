import type { Metadata } from "next";

import { ResumeList } from "@/features/resumes/components/resume-list";

export const metadata: Metadata = {
  title: "رزومه‌ها",
  robots: { index: false, follow: false },
};

export default function InternResumesPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight">رزومه‌ها</h2>
        <p className="text-sm text-muted-foreground">
          رزومه‌های خود را بسازید و برای درخواست استفاده کنید.
        </p>
      </div>
      <ResumeList />
    </div>
  );
}
