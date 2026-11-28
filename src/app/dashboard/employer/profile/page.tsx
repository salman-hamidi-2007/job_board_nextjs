"use client";

import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EmployerProfileForm } from "@/features/profiles/components/employer-profile-form";
import { useEmployerProfileQuery } from "@/features/profiles/hooks/use-employer-profile";
import { getErrorMessage } from "@/lib/api/errors";

export default function EmployerProfilePage() {
  const profileQuery = useEmployerProfileQuery();

  if (profileQuery.isLoading) {
    return <LoadingState />;
  }

  if (profileQuery.isError || !profileQuery.data) {
    return <ErrorState description={getErrorMessage(profileQuery.error)} />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-black tracking-tight">پروفایل کارفرما</h2>
        <p className="text-sm text-muted-foreground">اطلاعات تماس و معرفی خود را کامل کنید.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>ویرایش پروفایل</CardTitle>
          <CardDescription>{profileQuery.data.email}</CardDescription>
        </CardHeader>
        <CardContent>
          <EmployerProfileForm profile={profileQuery.data} />
        </CardContent>
      </Card>
    </div>
  );
}
