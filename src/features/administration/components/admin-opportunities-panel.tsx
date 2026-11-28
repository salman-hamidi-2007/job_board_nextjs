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
  useAdminOpportunitiesQuery,
  useReviewOpportunityMutation,
} from "@/features/administration/hooks/use-admin";
import type { OpportunityReviewDecision } from "@/features/administration/types/admin.types";
import {
  opportunityReviewDecisionLabels,
  opportunityStatusLabels,
} from "@/features/administration/utils/labels";
import { getErrorMessage } from "@/lib/api/errors";
import { formatDate } from "@/lib/utils/format";
import type { OpportunityStatus } from "@/types/api";

type StatusFilter = "pending_review" | "all" | OpportunityStatus;

export function AdminOpportunitiesPanel() {
  const opportunitiesQuery = useAdminOpportunitiesQuery();
  const reviewMutation = useReviewOpportunityMutation();
  const [filter, setFilter] = useState<StatusFilter>("pending_review");
  const [reasons, setReasons] = useState<Record<number, string>>({});

  const opportunities = useMemo(() => {
    const items = opportunitiesQuery.data ?? [];
    if (filter === "all") return items;
    return items.filter((item) => item.status === filter);
  }, [filter, opportunitiesQuery.data]);

  if (opportunitiesQuery.isLoading) {
    return <LoadingState />;
  }

  if (opportunitiesQuery.isError) {
    return <ErrorState description={getErrorMessage(opportunitiesQuery.error)} />;
  }

  return (
    <div className="space-y-4">
      <Select value={filter} onValueChange={(value) => setFilter(value as StatusFilter)}>
        <SelectTrigger className="w-56">
          <SelectValue placeholder="فیلتر وضعیت" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">همه</SelectItem>
          {(Object.keys(opportunityStatusLabels) as OpportunityStatus[]).map((status) => (
            <SelectItem key={status} value={status}>
              {opportunityStatusLabels[status]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {opportunities.length === 0 ? (
        <EmptyState title="فرصتی با این فیلتر یافت نشد" />
      ) : (
        <div className="grid gap-3">
          {opportunities.map((item) => (
            <Card key={item.id}>
              <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
                <div>
                  <CardTitle className="text-base">{item.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {item.company_name}
                    {item.location ? ` · ${item.location}` : ""}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    ثبت: {formatDate(item.created_at)}
                  </p>
                  {item.rejection_reason ? (
                    <p className="mt-1 text-xs text-destructive">{item.rejection_reason}</p>
                  ) : null}
                </div>
                <Badge>{opportunityStatusLabels[item.status] ?? item.status}</Badge>
              </CardHeader>
              {item.status === "pending_review" ? (
                <CardContent className="space-y-3">
                  <Textarea
                    placeholder="دلیل رد (اختیاری برای تأیید)"
                    value={reasons[item.id] ?? ""}
                    onChange={(event) =>
                      setReasons((current) => ({ ...current, [item.id]: event.target.value }))
                    }
                  />
                  <div className="flex flex-wrap gap-2">
                    {(
                      Object.keys(opportunityReviewDecisionLabels) as OpportunityReviewDecision[]
                    ).map((decision) => (
                      <Button
                        key={decision}
                        type="button"
                        size="sm"
                        variant={decision === "approve" ? "default" : "outline"}
                        disabled={reviewMutation.isPending}
                        onClick={() =>
                          reviewMutation.mutate({
                            opportunityId: item.id,
                            payload: {
                              decision,
                              reason: reasons[item.id]?.trim() || undefined,
                            },
                          })
                        }
                      >
                        {opportunityReviewDecisionLabels[decision]}
                      </Button>
                    ))}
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
