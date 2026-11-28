"use client";

import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CompletionMeter } from "@/features/profiles/components/completion-meter";
import { ProfileForm } from "@/features/profiles/components/profile-form";
import { useInternProfileQuery } from "@/features/profiles/hooks/use-intern-profile";
import { getErrorMessage } from "@/lib/api/errors";

export default function InternProfilePage() {
  const profileQuery = useInternProfileQuery();

  if (profileQuery.isLoading) {
    return <LoadingState />;
  }

  if (profileQuery.isError || !profileQuery.data) {
    return <ErrorState description={getErrorMessage(profileQuery.error)} />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-black tracking-tight">پروفایل</h2>
        <p className="text-sm text-muted-foreground">اطلاعات حرفه‌ای خود را کامل کنید.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>وضعیت تکمیل</CardTitle>
          <CardDescription>{profileQuery.data.email}</CardDescription>
        </CardHeader>
        <CardContent>
          <CompletionMeter percent={profileQuery.data.completion_percent} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>ویرایش پروفایل</CardTitle>
        </CardHeader>
        <CardContent>
          <ProfileForm profile={profileQuery.data} />
        </CardContent>
      </Card>
    </div>
  );
}
