import type { Opportunity } from "@/features/opportunities/types/opportunity.types";

/**
 * OpenAPI marks skill/reason fields loosely; FE treats runtime values as string[].
 */
export interface JobMatch {
  id: number;
  opportunity: Opportunity;
  match_score: number;
  matched_skills: string[];
  missing_skills: string[];
  reasons: string[];
  algorithm_version: string;
  is_notified: boolean;
  updated_at: string;
}

/** Runtime shape — OpenAPI currently documents an empty response body. */
export interface MatchingRefreshResponse {
  intern_user_id: number;
  matches: number;
  status: string;
}
