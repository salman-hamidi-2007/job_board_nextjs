import type { Metadata } from "next";

import { CompaniesBrowser } from "@/features/companies/components/companies-browser";

export const metadata: Metadata = {
  title: "شرکت‌ها",
  description: "شرکت‌های فعال با فرصت‌های منتشرشده در InternMatch",
};

interface CompaniesPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default function CompaniesPage({ searchParams }: CompaniesPageProps) {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-8 px-4 py-12">
      <header className="space-y-2 border-b border-border pb-6">
        <h1 className="text-3xl font-black tracking-tight text-navy md:text-4xl">شرکت‌ها</h1>
        <p className="text-muted-foreground">
          فهرست شرکت‌هایی که هم‌اکنون فرصت عمومی منتشر کرده‌اند.
        </p>
      </header>
      <CompaniesBrowser searchParams={searchParams} />
    </main>
  );
}
