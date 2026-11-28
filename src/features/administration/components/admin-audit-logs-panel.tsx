"use client";

import { EmptyState } from "@/components/feedback/empty-state";
import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAdminAuditLogsQuery } from "@/features/administration/hooks/use-admin";
import { getErrorMessage } from "@/lib/api/errors";
import { formatDate, formatRelativeDate } from "@/lib/utils/format";

export function AdminAuditLogsPanel() {
  const logsQuery = useAdminAuditLogsQuery();

  if (logsQuery.isLoading) {
    return <LoadingState />;
  }

  if (logsQuery.isError) {
    return <ErrorState description={getErrorMessage(logsQuery.error)} />;
  }

  const logs = logsQuery.data ?? [];
  if (logs.length === 0) {
    return <EmptyState title="لاگی ثبت نشده است" />;
  }

  return (
    <div className="grid gap-3">
      {logs.map((log) => (
        <Card key={log.id}>
          <CardHeader className="space-y-1">
            <CardTitle className="text-base">{log.action}</CardTitle>
            <p className="dir-ltr text-sm text-muted-foreground">{log.actor_email}</p>
            <p className="text-xs text-muted-foreground">
              {log.target_type} #{log.target_id} · {formatDate(log.created_at)} (
              {formatRelativeDate(log.created_at)})
            </p>
          </CardHeader>
          {(log.ip_address || log.metadata != null) && (
            <CardContent className="space-y-1 text-xs text-muted-foreground">
              {log.ip_address ? <p className="dir-ltr">IP: {log.ip_address}</p> : null}
              {log.metadata != null ? (
                <pre className="dir-ltr overflow-x-auto rounded-md bg-muted/40 p-2 text-[11px]">
                  {JSON.stringify(log.metadata, null, 2)}
                </pre>
              ) : null}
            </CardContent>
          )}
        </Card>
      ))}
    </div>
  );
}
