import { Suspense } from "react";

import { EmptyState } from "@/components/feedback/empty-state";
import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { PUBLIC_LIST_PAGE_SIZE } from "@/constants/pagination";
import { OpportunityCard } from "@/features/opportunities/components/opportunity-card";
import { OpportunityFilters } from "@/features/opportunities/components/opportunity-filters";
import { OpportunityPagination } from "@/features/opportunities/components/opportunity-pagination";
import { opportunityService } from "@/features/opportunities/services/opportunity.service";
import type { OpportunitySort } from "@/features/opportunities/types/opportunity.types";
import {
  applyClientOpportunityFilters,
  paginateItems,
} from "@/features/opportunities/utils/filter-opportunities";
import { ApiError, getErrorMessage } from "@/lib/api/errors";
import type { ExperienceLevel, OpportunityType, RemoteType } from "@/types/api";

interface OpportunitiesBrowserProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function firstValue(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) {
    return value[0];
  }
  return value;
}

async function OpportunitiesBrowserContent({ searchParams }: OpportunitiesBrowserProps) {
  const params = await searchParams;
  const q = firstValue(params.q);
  const type = firstValue(params.type) as OpportunityType | undefined;
  const skill = firstValue(params.skill);
  const location = firstValue(params.location);
  const experience = firstValue(params.experience) as ExperienceLevel | undefined;
  const remote = firstValue(params.remote) as RemoteType | undefined;
  const employment = firstValue(params.employment);
  const sort = (firstValue(params.sort) as OpportunitySort | undefined) ?? "newest";
  const page = Number(firstValue(params.page) ?? "1");

  let opportunities;
  let skills;

  try {
    [opportunities, skills] = await Promise.all([
      opportunityService.list({
        q,
        type: type && ["internship", "job", "project"].includes(type) ? type : undefined,
        skill,
        page: 1,
        pageSize: 100,
      }),
      opportunityService.listSkills(),
    ]);
  } catch (error) {
    return (
      <ErrorState
        title="خطا در دریافت فرصت‌ها"
        description={error instanceof ApiError ? error.message : getErrorMessage(error)}
      />
    );
  }

  const filtered = applyClientOpportunityFilters(opportunities, {
    location,
    experienceLevel: experience,
    remoteType: remote,
    employmentType: employment,
    sort,
  });

  const paginated = paginateItems(filtered, page, PUBLIC_LIST_PAGE_SIZE);
  const filterQuery = {
    q,
    type,
    skill,
    location,
    experience,
    remote,
    employment,
    sort: sort === "newest" ? undefined : sort,
  };

  return (
    <div className="space-y-6">
      <Suspense fallback={<LoadingState label="در حال آماده‌سازی فیلترها..." />}>
        <OpportunityFilters skills={skills} />
      </Suspense>

      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {paginated.total.toLocaleString("fa-IR")} فرصت پیدا شد
        </p>
      </div>

      {paginated.items.length === 0 ? (
        <EmptyState
          title="فرصتی پیدا نشد"
          description="فیلترها را تغییر دهید یا عبارت جستجوی دیگری امتحان کنید."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {paginated.items.map((opportunity) => (
            <OpportunityCard key={opportunity.id} opportunity={opportunity} />
          ))}
        </div>
      )}

      <OpportunityPagination
        page={paginated.page}
        totalPages={paginated.totalPages}
        searchParams={filterQuery}
      />
    </div>
  );
}

export function OpportunitiesBrowser(props: OpportunitiesBrowserProps) {
  return (
    <Suspense fallback={<LoadingState variant="skeleton" />}>
      <OpportunitiesBrowserContent {...props} />
    </Suspense>
  );
}
