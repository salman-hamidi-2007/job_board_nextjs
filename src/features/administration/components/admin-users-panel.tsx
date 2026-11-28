"use client";

import { EmptyState } from "@/components/feedback/empty-state";
import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  useAdminUsersQuery,
  useSetUserStatusMutation,
} from "@/features/administration/hooks/use-admin";
import { accountTypeLabels, userStatusLabels } from "@/features/administration/utils/labels";
import { getErrorMessage } from "@/lib/api/errors";
import { formatDate } from "@/lib/utils/format";
import type { UserStatus } from "@/types/api";

const editableStatuses: UserStatus[] = ["active", "suspended", "deactivated"];

export function AdminUsersPanel() {
  const usersQuery = useAdminUsersQuery();
  const statusMutation = useSetUserStatusMutation();

  if (usersQuery.isLoading) {
    return <LoadingState />;
  }

  if (usersQuery.isError) {
    return <ErrorState description={getErrorMessage(usersQuery.error)} />;
  }

  const users = usersQuery.data ?? [];
  if (users.length === 0) {
    return <EmptyState title="کاربری یافت نشد" />;
  }

  return (
    <div className="grid gap-3">
      {users.map((user) => (
        <Card key={user.id}>
          <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
            <div>
              <CardTitle className="text-base">
                {[user.first_name, user.last_name].filter(Boolean).join(" ") || user.email}
              </CardTitle>
              <p className="dir-ltr text-sm text-muted-foreground">{user.email}</p>
              <p className="text-xs text-muted-foreground">
                عضویت: {formatDate(user.date_joined)} · {accountTypeLabels[user.account_type]}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant={user.is_superuser ? "default" : "secondary"}>
                {user.is_superuser ? "سوپرادمین" : userStatusLabels[user.status]}
              </Badge>
              {user.is_staff ? <Badge variant="outline">staff</Badge> : null}
            </div>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-3">
            {user.is_superuser ? (
              <p className="text-sm text-muted-foreground">
                وضعیت سوپرادمین از این پنل تغییر نمی‌کند.
              </p>
            ) : (
              <Select
                value={user.status}
                onValueChange={(status) =>
                  statusMutation.mutate({
                    userId: user.id,
                    payload: { status: status as UserStatus },
                  })
                }
                disabled={statusMutation.isPending}
              >
                <SelectTrigger className="w-44">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {editableStatuses.map((status) => (
                    <SelectItem key={status} value={status}>
                      {userStatusLabels[status]}
                    </SelectItem>
                  ))}
                  {user.status === "pending_email" ? (
                    <SelectItem value="pending_email">{userStatusLabels.pending_email}</SelectItem>
                  ) : null}
                </SelectContent>
              </Select>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
