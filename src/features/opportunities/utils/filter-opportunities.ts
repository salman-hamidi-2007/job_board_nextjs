import type {
  Opportunity,
  OpportunitySort,
} from "@/features/opportunities/types/opportunity.types";
import type { ExperienceLevel, RemoteType } from "@/types/api";

export interface ClientOpportunityFilters {
  location?: string;
  experienceLevel?: ExperienceLevel | "";
  remoteType?: RemoteType | "";
  employmentType?: string;
  sort?: OpportunitySort;
}

export function applyClientOpportunityFilters(
  opportunities: Opportunity[],
  filters: ClientOpportunityFilters,
): Opportunity[] {
  let result = [...opportunities];

  if (filters.location?.trim()) {
    const needle = filters.location.trim().toLowerCase();
    result = result.filter((item) => item.location.toLowerCase().includes(needle));
  }

  if (filters.experienceLevel) {
    result = result.filter((item) => item.experience_level === filters.experienceLevel);
  }

  if (filters.remoteType) {
    result = result.filter((item) => item.remote_type === filters.remoteType);
  }

  if (filters.employmentType) {
    result = result.filter((item) => item.employment_type === filters.employmentType);
  }

  switch (filters.sort) {
    case "oldest":
      result.sort(
        (a, b) =>
          new Date(a.published_at ?? a.created_at).getTime() -
          new Date(b.published_at ?? b.created_at).getTime(),
      );
      break;
    case "title":
      result.sort((a, b) => a.title.localeCompare(b.title, "fa"));
      break;
    case "newest":
    default:
      result.sort(
        (a, b) =>
          new Date(b.published_at ?? b.created_at).getTime() -
          new Date(a.published_at ?? a.created_at).getTime(),
      );
      break;
  }

  return result;
}

export function paginateItems<T>(items: T[], page: number, pageSize: number) {
  const safePage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(safePage, totalPages);
  const start = (currentPage - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    page: currentPage,
    pageSize,
    total,
    totalPages,
  };
}
