"use client";

import Link from "next/link";

import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { dashboardRoutes } from "@/constants/routes";
import {
  useApplicationHistoryQuery,
  useApplicationQuery,
  useWithdrawApplicationMutation,
} from "@/features/applications/hooks/use-applications";
import { applicationStatusLabels } from "@/features/applications/utils/labels";
import { getErrorMessage } from "@/lib/api/errors";
import { formatDate } from "@/lib/utils/format";

interface ApplicationDetailProps {
  applicationId: number;
}

export function ApplicationDetail({ applicationId }: ApplicationDetailProps) {
  const applicationQuery = useApplicationQuery(applicationId);
  const historyQuery = useApplicationHistoryQuery(applicationId);
  const withdrawMutation = useWithdrawApplicationMutation();

  if (applicationQuery.isLoading) {
    return <LoadingState />;
  }

  if (applicationQuery.isError || !applicationQuery.data) {
    return <ErrorState description={getErrorMessage(applicationQuery.error)} />;
  }

  const application = applicationQuery.data;

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" size="sm">
        <Link href={dashboardRoutes.intern.applications}>بازگشت به درخواست‌ها</Link>
      </Button>

      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
          <div className="space-y-1">
            <CardTitle>{application.opportunity_title}</CardTitle>
            <p className="text-sm text-muted-foreground">{application.company_name}</p>
          </div>
          <Badge>{applicationStatusLabels[application.status] ?? application.status}</Badge>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p>
            <span className="text-muted-foreground">رزومه: </span>
            {application.resume_title}
          </p>
          <p>
            <span className="text-muted-foreground">تاریخ ارسال: </span>
            {formatDate(application.created_at)}
          </p>
          {application.cover_letter ? (
            <div className="space-y-1">
              <p className="text-muted-foreground">نامه همراه</p>
              <p className="whitespace-pre-wrap leading-7">{application.cover_letter}</p>
            </div>
          ) : null}
          {application.rejection_reason ? (
            <p className="text-destructive">دلیل رد: {application.rejection_reason}</p>
          ) : null}
          {application.status !== "withdrawn" &&
          application.status !== "accepted" &&
          application.status !== "rejected" ? (
            <Button
              type="button"
              variant="outline"
              disabled={withdrawMutation.isPending}
              onClick={() => withdrawMutation.mutate(application.id)}
            >
              انصراف از درخواست
            </Button>
          ) : null}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>تاریخچه وضعیت</CardTitle>
        </CardHeader>
        <CardContent>
          {historyQuery.isLoading ? (
            <LoadingState label="در حال دریافت تاریخچه..." />
          ) : historyQuery.isError ? (
            <ErrorState description={getErrorMessage(historyQuery.error)} />
          ) : (historyQuery.data ?? []).length === 0 ? (
            <p className="text-sm text-muted-foreground">تاریخچه‌ای ثبت نشده است.</p>
          ) : (
            <ol className="space-y-3">
              {(historyQuery.data ?? []).map((item) => (
                <li key={item.id} className="rounded-lg border border-border p-3 text-sm">
                  <p className="font-medium">
                    {applicationStatusLabels[
                      item.to_status as keyof typeof applicationStatusLabels
                    ] ?? item.to_status}
                  </p>
                  <p className="text-muted-foreground">
                    {formatDate(item.created_at)}
                    {item.note ? ` · ${item.note}` : ""}
                  </p>
                </li>
              ))}
            </ol>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
