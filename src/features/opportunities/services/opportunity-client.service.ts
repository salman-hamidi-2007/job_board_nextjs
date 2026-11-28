import { apiRequest } from "@/lib/api/client";
import { listQuery, normalizeList } from "@/lib/api/pagination";
import type {
  Opportunity,
  OpportunityListParams,
  OpportunitySkill,
} from "@/features/opportunities/types/opportunity.types";

/** Authenticated/browser client for opportunity reads inside dashboards. */
export const opportunityClientService = {
  async list(params: OpportunityListParams = {}) {
    const raw = await apiRequest<unknown>({
      method: "GET",
      url: "/opportunities/",
      params: listQuery({
        pageSize: 100,
        q: params.q,
        type: params.type,
        skill: params.skill,
      }),
    });
    return normalizeList<Opportunity>(raw);
  },

  getBySlug(slug: string) {
    return apiRequest<Opportunity>({
      method: "GET",
      url: `/opportunities/by-slug/${encodeURIComponent(slug)}/`,
    });
  },

  async listSkills() {
    const raw = await apiRequest<unknown>({
      method: "GET",
      url: "/opportunities/skills/",
      params: listQuery({ pageSize: 100 }),
    });
    return normalizeList<OpportunitySkill>(raw);
  },
};
