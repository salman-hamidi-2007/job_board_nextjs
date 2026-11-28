import type {
  AdminCompanySummary,
  AdminOpportunitySummary,
  AdminOverview,
  AdminReport,
  AdminSettingsResponse,
  AdminSettingsWrite,
  AdminUser,
  AuditLog,
  MatchingConfig,
  ResolveReportPayload,
  ReviewCompanyPayload,
  ReviewOpportunityPayload,
  SetUserStatusPayload,
} from "@/features/administration/types/admin.types";
import { apiRequest } from "@/lib/api/client";
import { listQuery, normalizeList } from "@/lib/api/pagination";

export const adminService = {
  overview() {
    return apiRequest<AdminOverview>({
      method: "GET",
      url: "/admin/overview/",
    });
  },

  async listUsers() {
    const raw = await apiRequest<unknown>({
      method: "GET",
      url: "/admin/users/",
      params: listQuery({ pageSize: 100 }),
    });
    return normalizeList<AdminUser>(raw);
  },

  setUserStatus(userId: number, payload: SetUserStatusPayload) {
    return apiRequest<AdminUser>({
      method: "POST",
      url: `/admin/users/${userId}/status/`,
      data: payload,
    });
  },

  async listCompanies() {
    const raw = await apiRequest<unknown>({
      method: "GET",
      url: "/admin/companies/",
      params: listQuery({ pageSize: 100 }),
    });
    return normalizeList<AdminCompanySummary>(raw);
  },

  reviewCompany(companyId: number, payload: ReviewCompanyPayload) {
    return apiRequest<AdminCompanySummary>({
      method: "POST",
      url: `/admin/companies/${companyId}/review/`,
      data: payload,
    });
  },

  suspendCompany(companyId: number) {
    return apiRequest<void>({
      method: "POST",
      url: `/admin/companies/${companyId}/suspend/`,
    });
  },

  async listOpportunities() {
    const raw = await apiRequest<unknown>({
      method: "GET",
      url: "/admin/opportunities/",
      params: listQuery({ pageSize: 100 }),
    });
    return normalizeList<AdminOpportunitySummary>(raw);
  },

  reviewOpportunity(opportunityId: number, payload: ReviewOpportunityPayload) {
    return apiRequest<AdminOpportunitySummary>({
      method: "POST",
      url: `/admin/opportunities/${opportunityId}/review/`,
      data: payload,
    });
  },

  async listReports() {
    const raw = await apiRequest<unknown>({
      method: "GET",
      url: "/admin/reports/",
      params: listQuery({ pageSize: 100 }),
    });
    return normalizeList<AdminReport>(raw);
  },

  resolveReport(reportId: number, payload: ResolveReportPayload) {
    return apiRequest<AdminReport>({
      method: "POST",
      url: `/admin/reports/${reportId}/resolve/`,
      data: payload,
    });
  },

  getSettings() {
    return apiRequest<AdminSettingsResponse>({
      method: "GET",
      url: "/admin/settings/",
    });
  },

  updateSettings(payload: AdminSettingsWrite) {
    return apiRequest<AdminSettingsResponse>({
      method: "PUT",
      url: "/admin/settings/",
      data: payload,
    });
  },

  /** Legacy matching config endpoint — still supported. */
  async getMatchingConfig() {
    const raw = await apiRequest<Partial<MatchingConfig> | null>({
      method: "GET",
      url: "/admin/matching/configuration/",
    });
    return {
      weights:
        raw && typeof raw === "object" && raw.weights && typeof raw.weights === "object"
          ? raw.weights
          : {},
      min_score_to_notify:
        raw && typeof raw === "object" && typeof raw.min_score_to_notify === "number"
          ? raw.min_score_to_notify
          : 0,
    } satisfies MatchingConfig;
  },

  async updateMatchingConfig(payload: MatchingConfig) {
    const raw = await apiRequest<Partial<MatchingConfig> | null>({
      method: "PUT",
      url: "/admin/matching/configuration/",
      data: payload,
    });
    if (
      raw &&
      typeof raw === "object" &&
      (raw.weights || typeof raw.min_score_to_notify === "number")
    ) {
      return {
        weights: raw.weights && typeof raw.weights === "object" ? raw.weights : payload.weights,
        min_score_to_notify:
          typeof raw.min_score_to_notify === "number"
            ? raw.min_score_to_notify
            : payload.min_score_to_notify,
      } satisfies MatchingConfig;
    }
    return payload;
  },

  async listAuditLogs() {
    const raw = await apiRequest<unknown>({
      method: "GET",
      url: "/audit/logs/",
      params: listQuery({ pageSize: 100 }),
    });
    return normalizeList<AuditLog>(raw);
  },

  refreshMatching() {
    return apiRequest<unknown>({
      method: "POST",
      url: "/matching/admin/refresh/",
    });
  },
};
