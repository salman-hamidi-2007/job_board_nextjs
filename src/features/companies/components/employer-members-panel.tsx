"use client";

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
import {
  useCompanyMembersQuery,
  useRemoveMemberMutation,
  useUpdateMemberRoleMutation,
} from "@/features/companies/hooks/use-employer-company";
import type { CompanyMemberRole } from "@/features/companies/types/company.types";
import { memberRoleLabels } from "@/features/companies/utils/labels";
import { useActiveCompany } from "@/features/organization/context/company-workspace";
import { getErrorMessage } from "@/lib/api/errors";
import { formatDate } from "@/lib/utils/format";

export function EmployerMembersPanel() {
  const {
    companyId,
    canManageMembers,
    isLoading: companyLoading,
    error: companyError,
  } = useActiveCompany();
  const membersQuery = useCompanyMembersQuery(companyId, companyId > 0);
  const updateRoleMutation = useUpdateMemberRoleMutation(companyId);
  const removeMutation = useRemoveMemberMutation(companyId);

  if (companyLoading || (companyId > 0 && membersQuery.isLoading)) {
    return <LoadingState />;
  }

  if (companyError) {
    return <ErrorState description={getErrorMessage(companyError)} />;
  }

  if (!companyId) {
    return <EmptyState title="ابتدا یک شرکت بسازید" />;
  }

  if (membersQuery.isError) {
    return <ErrorState description={getErrorMessage(membersQuery.error)} />;
  }

  const members = membersQuery.data ?? [];

  return (
    <div className="grid gap-3">
      {members.map((member) => (
        <Card key={member.id}>
          <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
            <div>
              <CardTitle className="text-base">{member.full_name || member.email}</CardTitle>
              <p className="dir-ltr text-sm text-muted-foreground">{member.email}</p>
              <p className="text-xs text-muted-foreground">عضویت: {formatDate(member.joined_at)}</p>
            </div>
            <Badge variant={member.is_active ? "default" : "secondary"}>
              {member.is_active ? "فعال" : "غیرفعال"}
            </Badge>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-3">
            {canManageMembers ? (
              <>
                <Select
                  value={member.role}
                  onValueChange={(role) =>
                    updateRoleMutation.mutate({
                      memberId: member.id,
                      role: role as CompanyMemberRole,
                    })
                  }
                >
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(memberRoleLabels).map(([value, label]) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={removeMutation.isPending}
                  onClick={() => removeMutation.mutate(member.id)}
                >
                  حذف
                </Button>
              </>
            ) : (
              <Badge variant="secondary">{memberRoleLabels[member.role]}</Badge>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
