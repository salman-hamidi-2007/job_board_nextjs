import { listQuery, normalizeList } from "@/lib/api/pagination";
import { serverFetchJson } from "@/lib/api/server-fetch";
import { opportunityService } from "@/features/opportunities/services/opportunity.service";
import type {
  CompanyPublic,
  PublicCompanyDetail,
  PublicCompanySummary,
} from "@/features/companies/types/company.types";

function toSummary(
  company: CompanyPublic,
  opportunities: Awaited<ReturnType<typeof opportunityService.list>> = [],
): PublicCompanySummary {
  const related = opportunities.filter((item) => item.company_slug === company.slug);
  const locations = related
    .map((item) => item.location)
    .filter((value, index, all): value is string => Boolean(value) && all.indexOf(value) === index);
  const opportunityTypes = related
    .map((item) => item.opportunity_type)
    .filter((value, index, all) => all.indexOf(value) === index);

  const cityLocation = [company.city, company.country].filter(Boolean).join("، ");

  return {
    ...company,
    opportunityCount: related.length,
    locations: locations.length > 0 ? locations : cityLocation ? [cityLocation] : [],
    opportunityTypes,
  };
}

export const companyService = {
  async listPublic(query?: string): Promise<PublicCompanySummary[]> {
    const [rawCompanies, opportunities] = await Promise.all([
      serverFetchJson<unknown>("/companies/", {
        searchParams: listQuery({ pageSize: 100, q: query }),
        next: { revalidate: 60 },
      }),
      opportunityService.list({ pageSize: 100 }),
    ]);

    const companies = normalizeList<CompanyPublic>(rawCompanies);
    return companies.map((company) => toSummary(company, opportunities));
  },

  async getPublicBySlug(slug: string): Promise<PublicCompanyDetail | null> {
    try {
      const [company, opportunities] = await Promise.all([
        serverFetchJson<CompanyPublic>(`/companies/by-slug/${encodeURIComponent(slug)}/`, {
          next: { revalidate: 60 },
        }),
        opportunityService.list({ pageSize: 100 }),
      ]);
      const summary = toSummary(company, opportunities);
      return {
        ...summary,
        opportunities: opportunities.filter((item) => item.company_slug === slug),
      };
    } catch {
      return null;
    }
  },
};
