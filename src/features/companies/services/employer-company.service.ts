import { apiRequest } from "@/lib/api/client";
import { listQuery, normalizeList } from "@/lib/api/pagination";
import type {
  Company,
  CompanyInvitation,
  CompanyMember,
  CompanyMemberRole,
  CompanyWritePayload,
  InviteMemberPayload,
  VerificationDocument,
} from "@/features/companies/types/company.types";

export const employerCompanyService = {
  async list() {
    const raw = await apiRequest<unknown>({
      method: "GET",
      url: "/companies/mine/",
      params: listQuery({ pageSize: 100 }),
    });
    return normalizeList<Company>(raw);
  },

  get(companyId: number) {
    return apiRequest<Company>({
      method: "GET",
      url: `/companies/${companyId}/`,
    });
  },

  create(payload: CompanyWritePayload) {
    return apiRequest<Company>({
      method: "POST",
      url: "/companies/",
      data: payload,
    });
  },

  update(companyId: number, payload: Partial<CompanyWritePayload>) {
    return apiRequest<Company>({
      method: "PATCH",
      url: `/companies/${companyId}/`,
      data: payload,
    });
  },

  submit(companyId: number) {
    return apiRequest<Company>({
      method: "POST",
      url: `/companies/${companyId}/submit/`,
    });
  },

  async listMembers(companyId: number) {
    const raw = await apiRequest<unknown>({
      method: "GET",
      url: `/companies/${companyId}/members/`,
      params: listQuery({ pageSize: 100 }),
    });
    return normalizeList<CompanyMember>(raw);
  },

  updateMemberRole(companyId: number, memberId: number, role: CompanyMemberRole) {
    return apiRequest<CompanyMember>({
      method: "PATCH",
      url: `/companies/${companyId}/members/${memberId}/`,
      data: { role },
    });
  },

  removeMember(companyId: number, memberId: number) {
    return apiRequest<void>({
      method: "DELETE",
      url: `/companies/${companyId}/members/${memberId}/`,
    });
  },

  async listInvitations(companyId: number) {
    const raw = await apiRequest<unknown>({
      method: "GET",
      url: `/companies/${companyId}/invitations/`,
      params: listQuery({ pageSize: 100 }),
    });
    return normalizeList<CompanyInvitation>(raw);
  },

  invite(companyId: number, payload: InviteMemberPayload) {
    return apiRequest<CompanyInvitation>({
      method: "POST",
      url: `/companies/${companyId}/invitations/`,
      data: payload,
    });
  },

  acceptInvitation(token: string) {
    return apiRequest<CompanyInvitation>({
      method: "POST",
      url: "/companies/invitations/accept/",
      data: { token },
    });
  },

  async listVerificationDocs(companyId: number) {
    const raw = await apiRequest<unknown>({
      method: "GET",
      url: `/companies/${companyId}/verification-docs/`,
      params: listQuery({ pageSize: 100 }),
    });
    return normalizeList<VerificationDocument>(raw);
  },

  uploadVerificationDoc(companyId: number, payload: { label?: string; file: string }) {
    return apiRequest<VerificationDocument>({
      method: "POST",
      url: `/companies/${companyId}/verification-docs/`,
      data: payload,
    });
  },
};
