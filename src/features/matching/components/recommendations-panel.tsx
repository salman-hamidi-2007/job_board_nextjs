"use client";

import Link from "next/link";

import { EmptyState } from "@/components/feedback/empty-state";
import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { publicRoutes } from "@/constants/routes";
import { ApplyDialog } from "@/features/applications/components/apply-dialog";
import { SaveOpportunityButton } from "@/features/opportunities/components/save-opportunity-button";
import {
  useRecommendationsQuery,
  useRefreshRecommendationsMutation,
} from "@/features/matching/hooks/use-recommendations";
import { getErrorMessage } from "@/lib/api/errors";

export function RecommendationsPanel() {
  const recommendationsQuery = useRecommendationsQuery();
  const refreshMutation = useRefreshRecommendationsMutation();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          پیشنهادها بر اساس پروفایل، مهارت‌ها و رزومه شما محاسبه می‌شوند.
        </p>
        <Button
          type="button"
          variant="outline"
          disabled={refreshMutation.isPending}
          onClick={() => refreshMutation.mutate()}
        >
          {refreshMutation.isPending ? "در حال به‌روزرسانی..." : "به‌روزرسانی تطبیق"}
        </Button>
      </div>

      {recommendationsQuery.isLoading ? <LoadingState /> : null}
      {recommendationsQuery.isError ? (
        <ErrorState description={getErrorMessage(recommendationsQuery.error)} />
      ) : null}

      {!recommendationsQuery.isLoading &&
      !recommendationsQuery.isError &&
      (recommendationsQuery.data ?? []).length === 0 ? (
        <EmptyState
          title="پیشنهادی موجود نیست"
          description="پروفایل را تکمیل کنید و سپس تطبیق را به‌روز کنید."
        />
      ) : null}

      <div className="grid gap-4">
        {(recommendationsQuery.data ?? []).map((match) => (
          <Card key={match.id}>
            <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
              <div className="space-y-1">
                <CardTitle className="text-lg">
                  <Link
                    href={publicRoutes.opportunityDetail(match.opportunity.slug)}
                    className="hover:text-primary"
                  >
                    {match.opportunity.title}
                  </Link>
                </CardTitle>
                <p className="text-sm text-muted-foreground">{match.opportunity.company_name}</p>
              </div>
              <Badge>{Math.round(match.match_score).toLocaleString("fa-IR")}٪</Badge>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              {match.matched_skills?.length ? (
                <div className="flex flex-wrap gap-1.5">
                  {match.matched_skills.map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              ) : null}
              {match.missing_skills?.length ? (
                <p className="text-muted-foreground">
                  مهارت‌های کم: {match.missing_skills.join("، ")}
                </p>
              ) : null}
              {match.reasons?.length ? (
                <ul className="list-disc space-y-1 pe-5 text-muted-foreground">
                  {match.reasons.map((reason) => (
                    <li key={reason}>{reason}</li>
                  ))}
                </ul>
              ) : null}
            </CardContent>
            <CardFooter className="flex flex-wrap gap-2">
              <ApplyDialog
                opportunityId={match.opportunity.id}
                opportunityTitle={match.opportunity.title}
              />
              <SaveOpportunityButton opportunityId={match.opportunity.id} />
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
