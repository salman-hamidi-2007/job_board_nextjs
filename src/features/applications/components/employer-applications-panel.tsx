"use client";

import Link from "next/link";

import { EmptyState } from "@/components/feedback/empty-state";
import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { dashboardRoutes } from "@/constants/routes";
import {
  useChangeApplicationStatusMutation,
  useEmployerApplicationsBundle,
} from "@/features/applications/hooks/use-employer-applications";
import { applicationStatusLabels } from "@/features/applications/utils/labels";
import { getErrorMessage } from "@/lib/api/errors";
import { formatDate } from "@/lib/utils/format";
import type { ApplicationStatus } from "@/types/api";

interface EmployerApplicationsPanelProps {
  detailBasePath?: string;
}

export function EmployerApplicationsPanel({
  detailBasePath = dashboardRoutes.employer.applications,
}: EmployerApplicationsPanelProps) {
  const { applications, isLoading, error } = useEmployerApplicationsBundle();
  const changeStatusMutation = useChangeApplicationStatusMutation();

  if (isLoading) {
    return <LoadingState />;
  }

  if (error) {
    return <ErrorState description={getErrorMessage(error)} />;
  }

  if (applications.length === 0) {
    return <EmptyState title="متقاضی‌ای وجود ندارد" />;
  }

  return (
    <div className="grid gap-4">
      {applications.map((application) => (
        <Card key={application.id}>
          <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
            <div>
              <CardTitle className="text-base">{application.opportunity_title}</CardTitle>
              <p className="dir-ltr text-sm text-muted-foreground">{application.applicant_email}</p>
              <p className="text-xs text-muted-foreground">{formatDate(application.created_at)}</p>
            </div>
            <Badge>{applicationStatusLabels[application.status]}</Badge>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-3">
            <Select
              value={application.status}
              onValueChange={(status) =>
                changeStatusMutation.mutate({
                  applicationId: application.id,
                  status: status as ApplicationStatus,
                })
              }
            >
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(applicationStatusLabels).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button asChild size="sm" variant="outline">
              <Link href={`${detailBasePath}/${application.id}`}>جزئیات</Link>
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
