"use client";

import { useState } from "react";

import { EmptyState } from "@/components/feedback/empty-state";
import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  useAdminCompaniesQuery,
  useReviewCompanyMutation,
  useSuspendCompanyMutation,
} from "@/features/administration/hooks/use-admin";
import type { CompanyReviewDecision } from "@/features/administration/types/admin.types";
import { companyReviewDecisionLabels } from "@/features/administration/utils/labels";
import { companyStatusLabels } from "@/features/companies/utils/labels";
import { getErrorMessage } from "@/lib/api/errors";
import { formatDate } from "@/lib/utils/format";

interface AdminCompaniesPanelProps {
  /** When true, only show companies awaiting review. */
  verificationsOnly?: boolean;
}

export function AdminCompaniesPanel({ verificationsOnly = false }: AdminCompaniesPanelProps) {
  const companiesQuery = useAdminCompaniesQuery();
  const reviewMutation = useReviewCompanyMutation();
  const suspendMutation = useSuspendCompanyMutation();
  const [reasons, setReasons] = useState<Record<number, string>>({});

  if (companiesQuery.isLoading) {
    return <LoadingState />;
  }

  if (companiesQuery.isError) {
    return <ErrorState description={getErrorMessage(companiesQuery.error)} />;
  }

  const companies = (companiesQuery.data ?? []).filter((company) =>
    verificationsOnly ? company.status === "pending_review" : true,
  );

  if (companies.length === 0) {
    return <EmptyState title={verificationsOnly ? "شرکتی در صف تأیید نیست" : "شرکتی یافت نشد"} />;
  }

  function review(companyId: number, decision: CompanyReviewDecision) {
    reviewMutation.mutate({
      companyId,
      payload: { decision, reason: reasons[companyId]?.trim() || undefined },
    });
  }

  return (
    <div className="grid gap-3">
      {companies.map((company) => (
        <Card key={company.id}>
          <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
            <div>
              <CardTitle className="text-base">{company.name}</CardTitle>
              <p className="text-sm text-muted-foreground">
                {[company.industry, company.city, company.country].filter(Boolean).join(" · ") ||
                  "—"}
              </p>
              <p className="dir-ltr text-xs text-muted-foreground">{company.contact_email}</p>
              <p className="text-xs text-muted-foreground">ثبت: {formatDate(company.created_at)}</p>
              {company.rejection_reason ? (
                <p className="mt-1 text-xs text-destructive">{company.rejection_reason}</p>
              ) : null}
            </div>
            <Badge>{companyStatusLabels[company.status]}</Badge>
          </CardHeader>
          <CardContent className="space-y-3">
            {(company.status === "pending_review" ||
              company.status === "needs_correction" ||
              company.status === "rejected") && (
              <Textarea
                placeholder="دلیل بررسی (اختیاری برای تأیید، توصیه‌شده برای رد/اصلاح)"
                value={reasons[company.id] ?? ""}
                onChange={(event) =>
                  setReasons((current) => ({ ...current, [company.id]: event.target.value }))
                }
              />
            )}
            <div className="flex flex-wrap gap-2">
              {company.status === "pending_review" || company.status === "needs_correction" ? (
                <>
                  {(Object.keys(companyReviewDecisionLabels) as CompanyReviewDecision[]).map(
                    (decision) => (
                      <Button
                        key={decision}
                        type="button"
                        size="sm"
                        variant={decision === "approve" ? "default" : "outline"}
                        disabled={reviewMutation.isPending}
                        onClick={() => review(company.id, decision)}
                      >
                        {companyReviewDecisionLabels[decision]}
                      </Button>
                    ),
                  )}
                </>
              ) : null}
              {company.status !== "suspended" ? (
                <Button
                  type="button"
                  size="sm"
                  variant="destructive"
                  disabled={suspendMutation.isPending}
                  onClick={() => suspendMutation.mutate(company.id)}
                >
                  تعلیق
                </Button>
              ) : null}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
