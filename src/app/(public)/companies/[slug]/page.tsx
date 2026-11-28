import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { EmptyState } from "@/components/feedback/empty-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { publicRoutes } from "@/constants/routes";
import { companyService } from "@/features/companies/services/company.service";
import { OpportunityCard } from "@/features/opportunities/components/opportunity-card";
import { opportunityTypeLabels } from "@/features/opportunities/utils/labels";
import type { OpportunityType } from "@/types/api";

interface CompanyDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CompanyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const company = await companyService.getPublicBySlug(slug);

  if (!company) {
    return { title: "شرکت" };
  }

  return {
    title: company.name,
    description: `${company.name} با ${company.opportunityCount} فرصت فعال در InternMatch`,
  };
}

async function CompanyDetailContent({ params }: CompanyDetailPageProps) {
  const { slug } = await params;
  const company = await companyService.getPublicBySlug(slug);

  if (!company) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-6xl space-y-8 px-4 py-12">
      <header className="space-y-4">
        <Button asChild variant="ghost" size="sm">
          <Link href={publicRoutes.companies}>بازگشت به شرکت‌ها</Link>
        </Button>
        <h1 className="text-3xl font-black tracking-tight text-navy md:text-4xl">{company.name}</h1>
        <p className="text-muted-foreground">
          {company.opportunityCount.toLocaleString("fa-IR")} فرصت فعال
          {company.locations.length > 0 ? ` · ${company.locations.join("، ")}` : ""}
        </p>
        <div className="flex flex-wrap gap-2">
          {company.opportunityTypes.map((type) => (
            <Badge key={type} variant="secondary">
              {opportunityTypeLabels[type as OpportunityType] ?? type}
            </Badge>
          ))}
        </div>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>درباره شرکت</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>{company.description || "توضیحی ثبت نشده است."}</p>
          <p>
            {[company.industry, company.city, company.country].filter(Boolean).join(" · ") || "—"}
          </p>
          {company.website ? (
            <a
              className="dir-ltr text-primary underline"
              href={company.website}
              target="_blank"
              rel="noreferrer"
            >
              {company.website}
            </a>
          ) : null}
        </CardContent>
      </Card>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">فرصت‌های فعال</h2>
        {company.opportunities.length === 0 ? (
          <EmptyState title="فرصتی وجود ندارد" />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {company.opportunities.map((opportunity) => (
              <OpportunityCard key={opportunity.id} opportunity={opportunity} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default function CompanyDetailPage(props: CompanyDetailPageProps) {
  return (
    <Suspense
      fallback={<LoadingState variant="skeleton" className="mx-auto max-w-6xl px-4 py-10" />}
    >
      <CompanyDetailContent {...props} />
    </Suspense>
  );
}
