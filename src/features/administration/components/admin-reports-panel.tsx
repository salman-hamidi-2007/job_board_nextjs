"use client";

import { useMemo, useState } from "react";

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
import { Textarea } from "@/components/ui/textarea";
import {
  useAdminReportsQuery,
  useResolveReportMutation,
} from "@/features/administration/hooks/use-admin";
import type { ResolveReportStatus } from "@/features/administration/types/admin.types";
import {
  reportReasonLabels,
  reportStatusLabels,
  reportTargetTypeLabels,
  resolveReportStatusLabels,
} from "@/features/administration/utils/labels";
import { getErrorMessage } from "@/lib/api/errors";
import { formatDate } from "@/lib/utils/format";

type Filter = "open_queue" | "all";

export function AdminReportsPanel() {
  const reportsQuery = useAdminReportsQuery();
  const resolveMutation = useResolveReportMutation();
  const [filter, setFilter] = useState<Filter>("open_queue");
  const [notes, setNotes] = useState<Record<number, string>>({});

  const reports = useMemo(() => {
    const items = reportsQuery.data ?? [];
    if (filter === "all") return items;
    return items.filter((item) => item.status === "open" || item.status === "under_review");
  }, [filter, reportsQuery.data]);

  if (reportsQuery.isLoading) {
    return <LoadingState />;
  }

  if (reportsQuery.isError) {
    return <ErrorState description={getErrorMessage(reportsQuery.error)} />;
  }

  return (
    <div className="space-y-4">
      <Select value={filter} onValueChange={(value) => setFilter(value as Filter)}>
        <SelectTrigger className="w-56">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="open_queue">صف باز</SelectItem>
          <SelectItem value="all">همه</SelectItem>
        </SelectContent>
      </Select>

      {reports.length === 0 ? (
        <EmptyState title="گزارشی یافت نشد" />
      ) : (
        <div className="grid gap-3">
          {reports.map((report) => (
            <Card key={report.id}>
              <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
                <div>
                  <CardTitle className="text-base">
                    {reportTargetTypeLabels[report.target_type]} #{report.target_id}
                  </CardTitle>
                  <p className="dir-ltr text-sm text-muted-foreground">{report.reporter_email}</p>
                  <p className="text-sm text-muted-foreground">
                    {reportReasonLabels[report.reason]}
                    {report.details ? ` · ${report.details}` : ""}
                  </p>
                  <p className="text-xs text-muted-foreground">{formatDate(report.created_at)}</p>
                </div>
                <Badge>{reportStatusLabels[report.status]}</Badge>
              </CardHeader>
              {report.status === "open" || report.status === "under_review" ? (
                <CardContent className="space-y-3">
                  <Textarea
                    placeholder="یادداشت رسیدگی (اختیاری)"
                    value={notes[report.id] ?? ""}
                    onChange={(event) =>
                      setNotes((current) => ({ ...current, [report.id]: event.target.value }))
                    }
                  />
                  <div className="flex flex-wrap gap-2">
                    {(Object.keys(resolveReportStatusLabels) as ResolveReportStatus[]).map(
                      (status) => (
                        <Button
                          key={status}
                          type="button"
                          size="sm"
                          variant={status === "resolved" ? "default" : "outline"}
                          disabled={resolveMutation.isPending}
                          onClick={() =>
                            resolveMutation.mutate({
                              reportId: report.id,
                              payload: {
                                status,
                                notes: notes[report.id]?.trim() || undefined,
                              },
                            })
                          }
                        >
                          {resolveReportStatusLabels[status]}
                        </Button>
                      ),
                    )}
                  </div>
                </CardContent>
              ) : null}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
