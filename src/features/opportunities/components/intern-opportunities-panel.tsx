"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { EmptyState } from "@/components/feedback/empty-state";
import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { publicRoutes } from "@/constants/routes";
import { ApplyDialog } from "@/features/applications/components/apply-dialog";
import { SaveOpportunityButton } from "@/features/opportunities/components/save-opportunity-button";
import { useOpportunitiesQuery } from "@/features/opportunities/hooks/use-saved-opportunities";
import { opportunityTypeLabels, remoteTypeLabels } from "@/features/opportunities/utils/labels";
import { getErrorMessage } from "@/lib/api/errors";
import { formatSalaryRange } from "@/lib/utils/format";
import type { OpportunityType } from "@/types/api";

export function InternOpportunitiesPanel() {
  const [q, setQ] = useState("");
  const [type, setType] = useState<OpportunityType | "all">("all");
  const opportunitiesQuery = useOpportunitiesQuery({
    type: type === "all" ? undefined : type,
  });

  const opportunities = useMemo(() => {
    const items = opportunitiesQuery.data ?? [];
    const needle = q.trim().toLowerCase();
    if (!needle) {
      return items;
    }
    return items.filter((item) =>
      [item.title, item.company_name, item.location].join(" ").toLowerCase().includes(needle),
    );
  }, [opportunitiesQuery.data, q]);

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-[1fr_180px]">
        <Input
          value={q}
          onChange={(event) => setQ(event.target.value)}
          placeholder="جستجو در عنوان یا شرکت..."
        />
        <Select value={type} onValueChange={(value) => setType(value as OpportunityType | "all")}>
          <SelectTrigger>
            <SelectValue placeholder="نوع" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">همه انواع</SelectItem>
            <SelectItem value="internship">کارآموزی</SelectItem>
            <SelectItem value="job">شغل</SelectItem>
            <SelectItem value="project">پروژه</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {opportunitiesQuery.isLoading ? <LoadingState /> : null}
      {opportunitiesQuery.isError ? (
        <ErrorState description={getErrorMessage(opportunitiesQuery.error)} />
      ) : null}

      {!opportunitiesQuery.isLoading &&
      !opportunitiesQuery.isError &&
      opportunities.length === 0 ? (
        <EmptyState title="فرصتی یافت نشد" />
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        {opportunities.map((opportunity) => (
          <Card key={opportunity.id}>
            <CardHeader className="gap-2">
              <div className="flex flex-wrap gap-2">
                <Badge>{opportunityTypeLabels[opportunity.opportunity_type]}</Badge>
                <Badge variant="secondary">{remoteTypeLabels[opportunity.remote_type]}</Badge>
              </div>
              <CardTitle className="text-lg">
                <Link
                  href={publicRoutes.opportunityDetail(opportunity.slug)}
                  className="hover:text-primary"
                >
                  {opportunity.title}
                </Link>
              </CardTitle>
              <p className="text-sm text-muted-foreground">{opportunity.company_name}</p>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>{opportunity.location || "نامشخص"}</p>
              <p>حقوق: {formatSalaryRange(opportunity.salary_min, opportunity.salary_max)}</p>
            </CardContent>
            <CardFooter className="flex flex-wrap gap-2">
              <ApplyDialog opportunityId={opportunity.id} opportunityTitle={opportunity.title} />
              <SaveOpportunityButton opportunityId={opportunity.id} size="default" />
              <Button asChild variant="ghost" size="sm">
                <Link href={publicRoutes.opportunityDetail(opportunity.slug)}>جزئیات</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
