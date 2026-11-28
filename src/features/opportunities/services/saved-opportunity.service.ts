import type { Opportunity } from "@/features/opportunities/types/opportunity.types";
import { apiRequest } from "@/lib/api/client";
import { listQuery, normalizeList } from "@/lib/api/pagination";

/**
 * Canonical intern saved list.
 * Prefer `/intern/saved-opportunities/` over the duplicate `/opportunities/saved/` paths.
 */
export const savedOpportunityService = {
  async list() {
    const raw = await apiRequest<unknown>({
      method: "GET",
      url: "/intern/saved-opportunities/",
      params: listQuery({ pageSize: 100 }),
    });
    return normalizeList<Opportunity>(raw);
  },

  /**
   * OpenAPI omits request/response body for POST; runtime accepts `{ opportunity_id }`.
   */
  async save(opportunityId: number): Promise<void> {
    await apiRequest<unknown>({
      method: "POST",
      url: "/intern/saved-opportunities/",
      data: { opportunity_id: opportunityId },
    });
  },

  unsave(opportunityId: number) {
    return apiRequest<void>({
      method: "DELETE",
      url: `/intern/saved-opportunities/${opportunityId}/`,
    });
  },
};
