"use client";

import Link from "next/link";
import { useQueries } from "@tanstack/react-query";

import { EmptyState } from "@/components/feedback/empty-state";
import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { dashboardRoutes } from "@/constants/routes";
import {
  employerApplicationQueryKeys,
  useEmployerApplicationsBundle,
} from "@/features/applications/hooks/use-employer-applications";
import { applicationService } from "@/features/applications/services/application.service";
import { getErrorMessage } from "@/lib/api/errors";
import { formatDate } from "@/lib/utils/format";
import { tokenStore } from "@/lib/api/token-store";

interface EmployerInterviewsPanelProps {
  detailBasePath?: string;
}

export function EmployerInterviewsPanel({
  detailBasePath = dashboardRoutes.employer.applications,
}: EmployerInterviewsPanelProps) {
  const { applications, isLoading, error } = useEmployerApplicationsBundle();

  const interviewQueries = useQueries({
    queries: applications.map((application) => ({
      queryKey: employerApplicationQueryKeys.interviews(application.id),
      enabled: tokenStore.hasSession(),
      queryFn: () => applicationService.listInterviews(application.id),
    })),
  });

  if (isLoading || interviewQueries.some((query) => query.isLoading)) {
    return <LoadingState />;
  }

  if (error) {
    return <ErrorState description={getErrorMessage(error)} />;
  }

  const rows = applications.flatMap((application, index) =>
    (interviewQueries[index]?.data ?? []).map((interview) => ({
      application,
      interview,
    })),
  );

  if (rows.length === 0) {
    return (
      <EmptyState
        title="مصاحبه‌ای زمان‌بندی نشده"
        description="از جزئیات هر درخواست می‌توانید مصاحبه بسازید."
      />
    );
  }

  return (
    <div className="grid gap-3">
      {rows.map(({ application, interview }) => (
        <Card key={`${application.id}-${interview.id}`}>
          <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
            <div>
              <CardTitle className="text-base">{application.opportunity_title}</CardTitle>
              <p className="dir-ltr text-sm text-muted-foreground">{application.applicant_email}</p>
            </div>
            <Badge variant="secondary">{interview.status}</Badge>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-between gap-3 text-sm">
            <div>
              <p>{formatDate(interview.scheduled_at)}</p>
              <p className="text-muted-foreground">{interview.location_or_link || "—"}</p>
            </div>
            <Button asChild size="sm" variant="outline">
              <Link href={`${detailBasePath}/${application.id}`}>جزئیات درخواست</Link>
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
