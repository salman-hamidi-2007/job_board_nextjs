import { Suspense } from "react";

import { EmptyState } from "@/components/feedback/empty-state";
import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { publicRoutes } from "@/constants/routes";
import { CompanyCard } from "@/features/companies/components/company-card";
import { companyService } from "@/features/companies/services/company.service";
import { getErrorMessage } from "@/lib/api/errors";

interface CompaniesBrowserProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

async function CompaniesBrowserContent({ searchParams }: CompaniesBrowserProps) {
  const params = await searchParams;
  const q = firstValue(params.q);

  let companies;

  try {
    companies = await companyService.listPublic(q);
  } catch (error) {
    return <ErrorState title="خطا در دریافت شرکت‌ها" description={getErrorMessage(error)} />;
  }

  return (
    <div className="space-y-6">
      <form className="flex flex-col gap-3 sm:flex-row" action={publicRoutes.companies}>
        <Input
          name="q"
          defaultValue={q ?? ""}
          placeholder="جستجوی نام شرکت"
          className="sm:max-w-md"
        />
        <Button type="submit">جستجو</Button>
      </form>

      {companies.length === 0 ? (
        <EmptyState
          title="شرکتی پیدا نشد"
          description="فعلاً شرکتی با فرصت منتشرشده مطابق جستجو وجود ندارد."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {companies.map((company) => (
            <CompanyCard key={company.slug} company={company} />
          ))}
        </div>
      )}
    </div>
  );
}

export function CompaniesBrowser(props: CompaniesBrowserProps) {
  return (
    <Suspense fallback={<LoadingState variant="skeleton" />}>
      <CompaniesBrowserContent {...props} />
    </Suspense>
  );
}
