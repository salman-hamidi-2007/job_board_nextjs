"use client";

import { EmptyState } from "@/components/feedback/empty-state";
import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  useLogoutAllMutation,
  useLogoutMutation,
  useRevokeSessionMutation,
  useSessionsQuery,
} from "@/features/auth/hooks/use-auth";
import { formatDate } from "@/lib/utils/format";
import { getErrorMessage } from "@/lib/api/errors";

export function SessionsPanel() {
  const sessionsQuery = useSessionsQuery();
  const revokeMutation = useRevokeSessionMutation();
  const logoutMutation = useLogoutMutation();
  const logoutAllMutation = useLogoutAllMutation();

  if (sessionsQuery.isLoading) {
    return <LoadingState />;
  }

  if (sessionsQuery.isError) {
    return <ErrorState description={getErrorMessage(sessionsQuery.error)} />;
  }

  const sessions = sessionsQuery.data ?? [];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>نشست‌های فعال</CardTitle>
          <CardDescription>دستگاه‌هایی که وارد حساب شما شده‌اند را مدیریت کنید.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {sessions.length === 0 ? (
            <EmptyState title="نشستی یافت نشد" />
          ) : (
            sessions.map((session) => (
              <div
                key={session.id}
                className="flex flex-col gap-3 rounded-lg border border-border p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1 text-sm">
                  <p className="font-medium text-foreground">
                    {session.device_label || "دستگاه ناشناس"}
                  </p>
                  <p className="dir-ltr text-muted-foreground">{session.user_agent}</p>
                  <p className="text-muted-foreground">
                    IP: <span className="dir-ltr">{session.ip_address ?? "—"}</span>
                    {" · "}
                    آخرین فعالیت: {formatDate(session.last_seen_at)}
                  </p>
                  <Badge variant={session.status === "active" ? "default" : "secondary"}>
                    {session.status}
                  </Badge>
                </div>
                {session.status === "active" ? (
                  <Button
                    type="button"
                    variant="outline"
                    disabled={revokeMutation.isPending}
                    onClick={() => revokeMutation.mutate(session.id)}
                  >
                    لغو نشست
                  </Button>
                ) : null}
              </div>
            ))
          )}
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-3">
        <Button
          type="button"
          variant="outline"
          disabled={logoutMutation.isPending}
          onClick={() => logoutMutation.mutate()}
        >
          خروج از این دستگاه
        </Button>
        <Button
          type="button"
          variant="destructive"
          disabled={logoutAllMutation.isPending}
          onClick={() => logoutAllMutation.mutate()}
        >
          خروج از همه دستگاه‌ها
        </Button>
      </div>
    </div>
  );
}
