import { listQuery, normalizeList, normalizePage } from "@/lib/api/pagination";
import { serverFetchJson } from "@/lib/api/server-fetch";
import type {
  Opportunity,
  OpportunityCategory,
  OpportunityListParams,
  OpportunitySkill,
} from "@/features/opportunities/types/opportunity.types";
import type { PaginatedResponse } from "@/types/api";

export const opportunityService = {
  async list(
    params: OpportunityListParams & { page?: number; pageSize?: number } = {},
  ): Promise<Opportunity[]> {
    const page = await this.listPage(params);
    return page.results;
  },

  async listPage(
    params: OpportunityListParams & { page?: number; pageSize?: number } = {},
  ): Promise<PaginatedResponse<Opportunity>> {
    const raw = await serverFetchJson<unknown>("/opportunities/", {
      searchParams: listQuery({
        page: params.page ?? 1,
        pageSize: params.pageSize ?? 100,
        q: params.q,
        type: params.type,
        skill: params.skill,
      }),
      next: { revalidate: 60 },
    });
    return normalizePage<Opportunity>(raw);
  },

  getBySlug(slug: string) {
    return serverFetchJson<Opportunity>(`/opportunities/by-slug/${encodeURIComponent(slug)}/`, {
      next: { revalidate: 60 },
    });
  },

  async listSkills() {
    const raw = await serverFetchJson<unknown>("/opportunities/skills/", {
      searchParams: listQuery({ pageSize: 100 }),
      next: { revalidate: 300 },
    });
    return normalizeList<OpportunitySkill>(raw);
  },

  async listCategories() {
    const raw = await serverFetchJson<unknown>("/opportunities/categories/", {
      searchParams: listQuery({ pageSize: 100 }),
      next: { revalidate: 300 },
    });
    return normalizeList<OpportunityCategory>(raw);
  },
};
