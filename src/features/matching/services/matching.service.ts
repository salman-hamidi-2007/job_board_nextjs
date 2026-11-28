import type { JobMatch, MatchingRefreshResponse } from "@/features/matching/types/job-match.types";
import { apiRequest } from "@/lib/api/client";
import { asPartialRecord, readNumberField, readStringField } from "@/lib/api/normalize";
import { listQuery, normalizeList } from "@/lib/api/pagination";

function normalizeRefreshResponse(raw: unknown): MatchingRefreshResponse {
  const record = asPartialRecord(raw);
  return {
    intern_user_id: readNumberField(record, ["intern_user_id"], 0),
    matches: readNumberField(record, ["matches"], 0),
    status: readStringField(record, ["status"], "ok"),
  };
}

export const matchingService = {
  async listRecommendations() {
    const raw = await apiRequest<unknown>({
      method: "GET",
      url: "/matching/recommendations/",
      params: listQuery({ pageSize: 100 }),
    });
    return normalizeList<JobMatch>(raw);
  },

  getRecommendation(matchId: number) {
    return apiRequest<JobMatch>({
      method: "GET",
      url: `/matching/recommendations/${matchId}/`,
    });
  },

  /** OpenAPI currently documents an empty 200 body; normalize runtime payload. */
  async refresh() {
    const raw = await apiRequest<unknown>({
      method: "POST",
      url: "/matching/refresh/",
    });
    return normalizeRefreshResponse(raw);
  },
};
