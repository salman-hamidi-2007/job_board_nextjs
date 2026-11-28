import { apiRequest } from "@/lib/api/client";
import { listQuery, normalizeList } from "@/lib/api/pagination";
import type { Opportunity } from "@/features/opportunities/types/opportunity.types";
import type { ExperienceLevel, OpportunityStatus, OpportunityType, RemoteType } from "@/types/api";
import type { EmploymentType } from "@/features/opportunities/types/opportunity.types";

/** Allowed values for `POST /opportunities/{id}/status/` (OpenAPI StatusChange). */
export type OpportunityLifecycleStatus = Extract<
  OpportunityStatus,
  "published" | "paused" | "closed" | "archived"
>;

export interface OpportunityWritePayload {
  title: string;
  opportunity_type?: OpportunityType;
  category?: number | null;
  description?: string;
  requirements?: string;
  experience_level?: ExperienceLevel;
  salary_min?: number | null;
  salary_max?: number | null;
  location?: string;
  remote_type?: RemoteType;
  employment_type?: EmploymentType;
  deadline?: string | null;
  capacity?: number;
  skill_names?: string[];
}

export const employerOpportunityService = {
  async listByCompany(companyId: number) {
    const raw = await apiRequest<unknown>({
      method: "GET",
      url: `/opportunities/company/${companyId}/`,
      params: listQuery({ pageSize: 100 }),
    });
    return normalizeList<Opportunity>(raw);
  },

  create(companyId: number, payload: OpportunityWritePayload) {
    return apiRequest<Opportunity>({
      method: "POST",
      url: `/opportunities/company/${companyId}/`,
      data: payload,
    });
  },

  update(opportunityId: number, payload: Partial<OpportunityWritePayload>) {
    return apiRequest<Opportunity>({
      method: "PATCH",
      url: `/opportunities/${opportunityId}/`,
      data: payload,
    });
  },

  submit(opportunityId: number) {
    return apiRequest<Opportunity>({
      method: "POST",
      url: `/opportunities/${opportunityId}/submit/`,
    });
  },

  publish(opportunityId: number) {
    return apiRequest<Opportunity>({
      method: "POST",
      url: `/opportunities/${opportunityId}/publish/`,
    });
  },

  changeStatus(opportunityId: number, status: OpportunityLifecycleStatus) {
    return apiRequest<Opportunity>({
      method: "POST",
      url: `/opportunities/${opportunityId}/status/`,
      data: { status },
    });
  },
};
