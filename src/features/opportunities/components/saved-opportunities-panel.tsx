"use client";

import Link from "next/link";

import { EmptyState } from "@/components/feedback/empty-state";
import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { dashboardRoutes, publicRoutes } from "@/constants/routes";
import { ApplyDialog } from "@/features/applications/components/apply-dialog";
import { SaveOpportunityButton } from "@/features/opportunities/components/save-opportunity-button";
import { useSavedOpportunitiesQuery } from "@/features/opportunities/hooks/use-saved-opportunities";
import { getErrorMessage } from "@/lib/api/errors";

export function SavedOpportunitiesPanel() {
  const savedQuery = useSavedOpportunitiesQuery();

  if (savedQuery.isLoading) {
    return <LoadingState />;
  }

  if (savedQuery.isError) {
    return <ErrorState description={getErrorMessage(savedQuery.error)} />;
  }

  const opportunities = savedQuery.data ?? [];

  if (opportunities.length === 0) {
    return (
      <EmptyState
        title="فرصت ذخیره‌شده‌ای نیست"
        action={
          <Button asChild variant="outline">
            <Link href={dashboardRoutes.intern.opportunities}>مرور فرصت‌ها</Link>
          </Button>
        }
      />
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {opportunities.map((opportunity) => (
        <Card key={opportunity.id}>
          <CardHeader>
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
          <CardContent className="text-sm text-muted-foreground">
            {opportunity.location || "نامشخص"}
          </CardContent>
          <CardFooter className="flex flex-wrap gap-2">
            <ApplyDialog opportunityId={opportunity.id} opportunityTitle={opportunity.title} />
            <SaveOpportunityButton opportunityId={opportunity.id} />
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
