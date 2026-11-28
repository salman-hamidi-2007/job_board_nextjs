import { apiRequest } from "@/lib/api/client";
import { listQuery, normalizeList } from "@/lib/api/pagination";
import type {
  Application,
  ApplicationStatusHistory,
  ApplyPayload,
} from "@/features/applications/types/application.types";

export const applicationService = {
  async list() {
    const raw = await apiRequest<unknown>({
      method: "GET",
      url: "/applications/",
      params: listQuery({ pageSize: 100 }),
    });
    return normalizeList<Application>(raw);
  },

  get(applicationId: number) {
    return apiRequest<Application>({
      method: "GET",
      url: `/applications/${applicationId}/`,
    });
  },

  apply(payload: ApplyPayload) {
    return apiRequest<Application>({
      method: "POST",
      url: "/applications/",
      data: payload,
    });
  },

  async history(applicationId: number) {
    const raw = await apiRequest<unknown>({
      method: "GET",
      url: `/applications/${applicationId}/history/`,
      params: listQuery({ pageSize: 100 }),
    });
    return normalizeList<ApplicationStatusHistory>(raw);
  },

  withdraw(applicationId: number) {
    return apiRequest<Application>({
      method: "POST",
      url: `/applications/${applicationId}/withdraw/`,
    });
  },

  async listByOpportunity(opportunityId: number) {
    const raw = await apiRequest<unknown>({
      method: "GET",
      url: `/applications/opportunity/${opportunityId}/`,
      params: listQuery({ pageSize: 100 }),
    });
    return normalizeList<Application>(raw);
  },

  changeStatus(
    applicationId: number,
    payload: { status: Application["status"]; note?: string; rejection_reason?: string },
  ) {
    return apiRequest<Application>({
      method: "POST",
      url: `/applications/${applicationId}/status/`,
      data: payload,
    });
  },

  async listNotes(applicationId: number) {
    const raw = await apiRequest<unknown>({
      method: "GET",
      url: `/applications/${applicationId}/notes/`,
      params: listQuery({ pageSize: 100 }),
    });
    return normalizeList<{
      id: number;
      body: string;
      is_internal: boolean;
      author_email: string;
      created_at: string;
    }>(raw);
  },

  addNote(applicationId: number, body: string) {
    return apiRequest<{
      id: number;
      body: string;
      is_internal: boolean;
      author_email: string;
      created_at: string;
    }>({
      method: "POST",
      url: `/applications/${applicationId}/notes/`,
      data: { body },
    });
  },

  async listInterviews(applicationId: number) {
    const raw = await apiRequest<unknown>({
      method: "GET",
      url: `/applications/${applicationId}/interviews/`,
      params: listQuery({ pageSize: 100 }),
    });
    return normalizeList<{
      id: number;
      scheduled_at: string;
      location_or_link: string;
      notes: string;
      result: string;
      status: "scheduled" | "completed" | "cancelled" | "no_show";
      created_at: string;
    }>(raw);
  },

  createInterview(
    applicationId: number,
    payload: { scheduled_at: string; location_or_link?: string; notes?: string },
  ) {
    return apiRequest<{
      id: number;
      scheduled_at: string;
      location_or_link: string;
      notes: string;
      result: string;
      status: "scheduled" | "completed" | "cancelled" | "no_show";
      created_at: string;
    }>({
      method: "POST",
      url: `/applications/${applicationId}/interviews/`,
      data: payload,
    });
  },
};
