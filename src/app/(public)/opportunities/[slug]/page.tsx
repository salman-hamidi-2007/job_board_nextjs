import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { MapPinIcon } from "lucide-react";

import { LoadingState } from "@/components/feedback/loading-state";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { publicRoutes } from "@/constants/routes";
import { OpportunityDetailActions } from "@/features/opportunities/components/opportunity-detail-actions";
import { opportunityService } from "@/features/opportunities/services/opportunity.service";
import {
  employmentTypeLabels,
  experienceLevelLabels,
  opportunityTypeLabels,
  remoteTypeLabels,
} from "@/features/opportunities/utils/labels";
import { ApiError } from "@/lib/api/errors";
import { formatDate, formatSalaryRange } from "@/lib/utils/format";

interface OpportunityDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: OpportunityDetailPageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const opportunity = await opportunityService.getBySlug(slug);
    return {
      title: opportunity.title,
      description:
        opportunity.description?.slice(0, 160) ||
        `${opportunity.title} در ${opportunity.company_name}`,
      openGraph: {
        title: opportunity.title,
        description: opportunity.company_name,
      },
    };
  } catch {
    return { title: "فرصت" };
  }
}

async function OpportunityDetailContent({ params }: OpportunityDetailPageProps) {
  const { slug } = await params;

  let opportunity;

  try {
    opportunity = await opportunityService.getBySlug(slug);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }
    throw error;
  }

  return (
    <main className="mx-auto w-full max-w-6xl space-y-8 px-4 py-12">
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <article className="space-y-6">
          <header className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge>{opportunityTypeLabels[opportunity.opportunity_type]}</Badge>
              <Badge variant="secondary">{remoteTypeLabels[opportunity.remote_type]}</Badge>
              <Badge variant="outline">
                {employmentTypeLabels[opportunity.employment_type] ?? opportunity.employment_type}
              </Badge>
            </div>
            <h1 className="text-3xl font-black tracking-tight text-navy md:text-4xl">
              {opportunity.title}
            </h1>
            <p className="text-muted-foreground">
              <Link
                href={publicRoutes.companyDetail(opportunity.company_slug)}
                className="font-medium text-foreground hover:text-primary"
              >
                {opportunity.company_name}
              </Link>
              {" · "}
              منتشر شده در {formatDate(opportunity.published_at ?? opportunity.created_at)}
            </p>
          </header>

          <Card>
            <CardHeader>
              <CardTitle>شرح فرصت</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 whitespace-pre-wrap text-sm leading-7 text-muted-foreground">
              {opportunity.description?.trim() || "توضیحی ثبت نشده است."}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>شرایط احراز</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 whitespace-pre-wrap text-sm leading-7 text-muted-foreground">
              {opportunity.requirements?.trim() || "شرایط خاصی ثبت نشده است."}
            </CardContent>
          </Card>

          {opportunity.skills.length > 0 ? (
            <Card>
              <CardHeader>
                <CardTitle>مهارت‌های موردنیاز</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {opportunity.skills.map((skill) => (
                  <Badge key={skill.id} variant="outline">
                    {skill.name}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          ) : null}
        </article>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <Card>
            <CardHeader>
              <CardTitle>اطلاعات کلیدی</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p className="flex items-center gap-2 text-muted-foreground">
                <MapPinIcon className="size-4" />
                {opportunity.location || "نامشخص"}
              </p>
              <Separator />
              <p>
                <span className="text-muted-foreground">سطح تجربه: </span>
                {experienceLevelLabels[opportunity.experience_level]}
              </p>
              <p>
                <span className="text-muted-foreground">حقوق: </span>
                {formatSalaryRange(opportunity.salary_min, opportunity.salary_max)}
              </p>
              <p>
                <span className="text-muted-foreground">مهلت درخواست: </span>
                {formatDate(opportunity.deadline)}
              </p>
              <p>
                <span className="text-muted-foreground">ظرفیت: </span>
                {opportunity.capacity.toLocaleString("fa-IR")}
              </p>
            </CardContent>
          </Card>

          <OpportunityDetailActions
            opportunityId={opportunity.id}
            opportunityTitle={opportunity.title}
            loginNextPath={publicRoutes.opportunityDetail(opportunity.slug)}
          />
        </aside>
      </div>
    </main>
  );
}

export default function OpportunityDetailPage(props: OpportunityDetailPageProps) {
  return (
    <Suspense
      fallback={<LoadingState variant="skeleton" className="mx-auto max-w-6xl px-4 py-10" />}
    >
      <OpportunityDetailContent {...props} />
    </Suspense>
  );
}
