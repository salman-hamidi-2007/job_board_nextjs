import Link from "next/link";
import { Suspense } from "react";

import { LoadingState } from "@/components/feedback/loading-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { authRoutes, publicRoutes } from "@/constants/routes";
import { CompanyCard } from "@/features/companies/components/company-card";
import { companyService } from "@/features/companies/services/company.service";
import { OpportunityCard } from "@/features/opportunities/components/opportunity-card";
import { opportunityService } from "@/features/opportunities/services/opportunity.service";

async function FeaturedOpportunities() {
  const opportunities = await opportunityService.list();
  const featured = opportunities.slice(0, 3);

  if (featured.length === 0) {
    return <p className="text-sm text-muted-foreground">هنوز فرصت منتشرشده‌ای وجود ندارد.</p>;
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {featured.map((opportunity) => (
        <OpportunityCard key={opportunity.id} opportunity={opportunity} />
      ))}
    </div>
  );
}

async function ActiveCompanies() {
  const companies = await companyService.listPublic();
  const featured = companies.slice(0, 3);

  if (featured.length === 0) {
    return <p className="text-sm text-muted-foreground">هنوز شرکت فعالی در فهرست عمومی نیست.</p>;
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {featured.map((company) => (
        <CompanyCard key={company.slug} company={company} />
      ))}
    </div>
  );
}

async function PlatformStats() {
  const [opportunities, companies] = await Promise.all([
    opportunityService.list(),
    companyService.listPublic(),
  ]);

  const stats = [
    { label: "فرصت منتشرشده", value: opportunities.length },
    { label: "شرکت فعال", value: companies.length },
    {
      label: "مهارت پوشش‌داده‌شده",
      value: new Set(opportunities.flatMap((item) => item.skills.map((skill) => skill.slug))).size,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.label} className="bg-card text-center sm:text-start">
          <CardHeader>
            <CardTitle className="text-3xl font-black text-navy md:text-4xl">
              {stat.value.toLocaleString("fa-IR")}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">{stat.label}</CardContent>
        </Card>
      ))}
    </div>
  );
}

const steps = [
  {
    title: "ساخت حساب",
    description: "به‌عنوان کارآموز یا کارفرما ثبت‌نام کنید و پروفایل خود را تکمیل کنید.",
  },
  {
    title: "کشف فرصت‌ها",
    description: "فرصت‌های شغلی، کارآموزی و پروژه‌ای را جستجو و فیلتر کنید.",
  },
  {
    title: "تطبیق و اقدام",
    description: "فرصت مناسب را ذخیره کنید، درخواست بفرستید و مسیر همکاری را پیش ببرید.",
  },
] as const;

const benefits = [
  "جستجو و فیلتر پیشرفته فرصت‌ها",
  "نمایش شرکت‌های دارای فرصت فعال",
  "مسیر جداگانه برای کارجو و کارفرما",
  "آمادگی برای تطبیق هوشمند و اعلان‌ها",
] as const;

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="relative overflow-hidden hero-wash">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-70 [background:radial-gradient(ellipse_at_top_right,rgb(0_40_116_/_0.08),transparent_55%)] dark:[background:radial-gradient(ellipse_at_top_right,rgb(76_111_182_/_0.18),transparent_55%)]"
        />
        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-20 md:gap-7 md:py-28">
          <p className="animate-in fade-in slide-in-from-bottom-2 text-sm font-bold text-primary duration-500 fill-mode-both">
            InternMatch
          </p>
          <h1 className="animate-in fade-in slide-in-from-bottom-3 max-w-3xl text-4xl font-black leading-[1.25] tracking-tight text-navy delay-75 duration-700 fill-mode-both md:text-6xl">
            مسیر شغلی و کارآموزی، شفاف و هدفمند
          </h1>
          <p className="animate-in fade-in slide-in-from-bottom-3 max-w-2xl text-lg leading-8 text-muted-foreground delay-150 duration-700 fill-mode-both">
            انتشار فرصت‌ها، ساخت رزومه و اتصال هوشمند کارجویان به سازمان‌ها — با تجربهٔ فارسی و
            نقش‌محور.
          </p>
          <div className="animate-in fade-in slide-in-from-bottom-2 flex flex-wrap gap-3 delay-200 duration-700 fill-mode-both">
            <Button asChild size="lg">
              <Link href={authRoutes.register}>شروع رایگان</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href={publicRoutes.opportunities}>مشاهده فرصت‌ها</Link>
            </Button>
          </div>
          <form
            action={publicRoutes.opportunities}
            className="animate-in fade-in slide-in-from-bottom-2 flex w-full max-w-2xl flex-col gap-3 delay-300 duration-700 fill-mode-both sm:flex-row"
          >
            <input
              name="q"
              placeholder="جستجوی فرصت، مهارت یا عنوان..."
              className="h-11 flex-1 rounded-[10px] border border-input bg-card px-3 text-sm shadow-sm outline-none transition focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/20"
            />
            <Button type="submit" size="lg" variant="secondary">
              جستجو
            </Button>
          </form>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl space-y-6 px-4 py-16">
        <div className="space-y-2">
          <h2 className="text-2xl font-black tracking-tight">فرصت‌های منتخب</h2>
          <p className="text-muted-foreground">تازه‌ترین فرصت‌های منتشرشده روی پلتفرم.</p>
        </div>
        <Suspense fallback={<LoadingState />}>
          <FeaturedOpportunities />
        </Suspense>
        <Button asChild variant="outline">
          <Link href={publicRoutes.opportunities}>مشاهده همه فرصت‌ها</Link>
        </Button>
      </section>

      <section className="border-y border-border bg-surface-alt">
        <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-16">
          <div className="space-y-2">
            <h2 className="text-2xl font-black tracking-tight">شرکت‌های فعال</h2>
            <p className="text-muted-foreground">سازمان‌هایی که الان فرصت عمومی دارند.</p>
          </div>
          <Suspense fallback={<LoadingState />}>
            <ActiveCompanies />
          </Suspense>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl space-y-6 px-4 py-16">
        <div className="space-y-2">
          <h2 className="text-2xl font-black tracking-tight">نحوه کار</h2>
          <p className="text-muted-foreground">از ثبت‌نام تا اقدام، در سه گام.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <Card key={step.title}>
              <CardHeader>
                <p className="text-sm font-bold text-primary">
                  گام {(index + 1).toLocaleString("fa-IR")}
                </p>
                <CardTitle>{step.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-7 text-muted-foreground">
                {step.description}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface-alt">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-16 lg:grid-cols-2">
          <div className="space-y-3">
            <h2 className="text-2xl font-black tracking-tight">چرا InternMatch؟</h2>
            <p className="leading-7 text-muted-foreground">
              تمرکز روی تجربه فارسی، مسیر نقش‌محور و اتصال API-driven به بک‌اند Django.
            </p>
          </div>
          <ul className="space-y-3 text-sm text-muted-foreground">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="rounded-[10px] border border-border bg-card px-4 py-3 shadow-card"
              >
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl space-y-6 px-4 py-16">
        <div className="space-y-2">
          <h2 className="text-2xl font-black tracking-tight">آمار پلتفرم</h2>
          <p className="text-muted-foreground">بر اساس داده‌های عمومی منتشرشده.</p>
        </div>
        <Suspense fallback={<LoadingState />}>
          <PlatformStats />
        </Suspense>
      </section>

      <section className="border-t border-border bg-primary px-4 py-16 text-primary-foreground">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <h2 className="text-2xl font-black tracking-tight">
              همین حالا مسیر شغلی‌تان را شروع کنید
            </h2>
            <p className="text-primary-foreground/85">ثبت‌نام رایگان برای کارجو و کارفرما.</p>
          </div>
          <Button asChild size="lg" variant="secondary">
            <Link href={authRoutes.register}>ایجاد حساب</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
