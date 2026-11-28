"use client";

import Link from "next/link";

import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { PageHeader } from "@/components/layouts/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { dashboardRoutes } from "@/constants/routes";
import { useApplicationsQuery } from "@/features/applications/hooks/use-applications";
import { applicationStatusLabels } from "@/features/applications/utils/labels";
import { useRecommendationsQuery } from "@/features/matching/hooks/use-recommendations";
import { useUnreadCountQuery } from "@/features/notifications/hooks/use-notifications";
import { CompletionMeter } from "@/features/profiles/components/completion-meter";
import { useInternProfileQuery } from "@/features/profiles/hooks/use-intern-profile";
import { useResumesQuery } from "@/features/resumes/hooks/use-resumes";
import { getErrorMessage } from "@/lib/api/errors";
import { formatDate } from "@/lib/utils/format";

export function InternOverview() {
  const profileQuery = useInternProfileQuery();
  const resumesQuery = useResumesQuery();
  const applicationsQuery = useApplicationsQuery();
  const recommendationsQuery = useRecommendationsQuery();
  const unreadQuery = useUnreadCountQuery();

  if (profileQuery.isLoading) {
    return <LoadingState />;
  }

  if (profileQuery.isError || !profileQuery.data) {
    return <ErrorState description={getErrorMessage(profileQuery.error)} />;
  }

  const profile = profileQuery.data;
  const recentApplications = (applicationsQuery.data ?? []).slice(0, 3);
  const topMatches = (recommendationsQuery.data ?? []).slice(0, 3);

  return (
    <div className="space-y-6">
      <PageHeader
        title={`سلام ${profile.first_name || "کارآموز"}`}
        description={
          profile.headline || "پروفایل و رزومه را تکمیل کنید تا پیشنهادهای بهتری بگیرید."
        }
        actions={
          <>
            <Button asChild size="sm">
              <Link href={dashboardRoutes.intern.profile}>ویرایش پروفایل</Link>
            </Button>
            <Button asChild size="sm" variant="outline">
              <Link href={dashboardRoutes.intern.resumes}>رزومه‌ها</Link>
            </Button>
            <Button asChild size="sm" variant="outline">
              <Link href={dashboardRoutes.intern.recommendations}>پیشنهادها</Link>
            </Button>
          </>
        }
      />

      <Card>
        <CardHeader>
          <CardTitle>تکمیل پروفایل</CardTitle>
          <CardDescription>پیشرفت ساخت پروفایل کارآموز</CardDescription>
        </CardHeader>
        <CardContent>
          <CompletionMeter percent={profile.completion_percent} />
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          title="رزومه‌ها"
          value={(resumesQuery.data ?? []).length}
          href={dashboardRoutes.intern.resumes}
        />
        <StatCard
          title="درخواست‌ها"
          value={(applicationsQuery.data ?? []).length}
          href={dashboardRoutes.intern.applications}
        />
        <StatCard
          title="اعلان‌های خوانده‌نشده"
          value={unreadQuery.data?.unread ?? 0}
          href={dashboardRoutes.intern.notifications}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">آخرین درخواست‌ها</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href={dashboardRoutes.intern.applications}>همه</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentApplications.length === 0 ? (
              <p className="text-sm text-muted-foreground">هنوز درخواستی ندارید.</p>
            ) : (
              recentApplications.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[10px] border border-border bg-surface-alt/60 p-3 text-sm"
                >
                  <p className="font-bold">{item.opportunity_title}</p>
                  <p className="text-muted-foreground">
                    {applicationStatusLabels[item.status]} · {formatDate(item.created_at)}
                  </p>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">بهترین پیشنهادها</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href={dashboardRoutes.intern.recommendations}>همه</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {topMatches.length === 0 ? (
              <p className="text-sm text-muted-foreground">پیشنهادی آماده نیست.</p>
            ) : (
              topMatches.map((match) => (
                <div
                  key={match.id}
                  className="rounded-[10px] border border-border bg-surface-alt/60 p-3 text-sm"
                >
                  <p className="font-bold">{match.opportunity.title}</p>
                  <p className="text-muted-foreground">
                    {Math.round(match.match_score).toLocaleString("fa-IR")}٪ تطبیق ·{" "}
                    {match.opportunity.company_name}
                  </p>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ title, value, href }: { title: string; value: number; href: string }) {
  return (
    <Card className="bg-card">
      <CardHeader className="pb-2">
        <CardDescription>{title}</CardDescription>
        <CardTitle className="text-3xl font-black tabular-nums text-navy">
          {value.toLocaleString("fa-IR")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Button asChild variant="ghost" size="sm" className="px-0 text-primary">
          <Link href={href}>مشاهده</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
