import type { Metadata } from "next";

import { OpportunitiesBrowser } from "@/features/opportunities/components/opportunities-browser";

export const metadata: Metadata = {
  title: "فرصت‌ها",
  description: "جستجو و مشاهده فرصت‌های شغلی، کارآموزی و پروژه‌ای در InternMatch",
};

interface OpportunitiesPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default function OpportunitiesPage({ searchParams }: OpportunitiesPageProps) {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-8 px-4 py-12">
      <header className="space-y-2 border-b border-border pb-6">
        <h1 className="text-3xl font-black tracking-tight text-navy md:text-4xl">فرصت‌ها</h1>
        <p className="text-muted-foreground">
          فرصت‌های کارآموزی، شغلی و پروژه‌ای را جستجو و فیلتر کنید.
        </p>
      </header>
      <OpportunitiesBrowser searchParams={searchParams} />
    </main>
  );
}
