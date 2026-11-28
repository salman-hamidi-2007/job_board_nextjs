"use client";

import Link from "next/link";

import { EmptyState } from "@/components/feedback/empty-state";
import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { dashboardRoutes } from "@/constants/routes";
import {
  useApplicationsQuery,
  useWithdrawApplicationMutation,
} from "@/features/applications/hooks/use-applications";
import { applicationStatusLabels } from "@/features/applications/utils/labels";
import { getErrorMessage } from "@/lib/api/errors";
import { formatDate } from "@/lib/utils/format";

export function ApplicationsPanel() {
  const applicationsQuery = useApplicationsQuery();
  const withdrawMutation = useWithdrawApplicationMutation();

  if (applicationsQuery.isLoading) {
    return <LoadingState />;
  }

  if (applicationsQuery.isError) {
    return <ErrorState description={getErrorMessage(applicationsQuery.error)} />;
  }

  const applications = applicationsQuery.data ?? [];

  if (applications.length === 0) {
    return (
      <EmptyState
        title="درخواستی ثبت نشده"
        description="از بخش فرصت‌ها یا پیشنهادها درخواست بفرستید."
        action={
          <Button asChild variant="outline">
            <Link href={dashboardRoutes.intern.opportunities}>مشاهده فرصت‌ها</Link>
          </Button>
        }
      />
    );
  }

  return (
    <div className="grid gap-4">
      {applications.map((application) => (
        <Card key={application.id}>
          <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
            <div className="space-y-1">
              <CardTitle className="text-lg">{application.opportunity_title}</CardTitle>
              <CardDescription>
                {application.company_name} · {formatDate(application.created_at)}
              </CardDescription>
            </div>
            <Badge variant="secondary">
              {applicationStatusLabels[application.status] ?? application.status}
            </Badge>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button asChild size="sm" variant="outline">
              <Link href={`${dashboardRoutes.intern.applications}/${application.id}`}>جزئیات</Link>
            </Button>
            {application.status !== "withdrawn" &&
            application.status !== "accepted" &&
            application.status !== "rejected" ? (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                disabled={withdrawMutation.isPending}
                onClick={() => withdrawMutation.mutate(application.id)}
              >
                انصراف
              </Button>
            ) : null}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
