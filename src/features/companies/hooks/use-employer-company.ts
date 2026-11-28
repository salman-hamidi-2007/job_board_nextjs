"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { employerCompanyService } from "@/features/companies/services/employer-company.service";
import type {
  CompanyMemberRole,
  CompanyWritePayload,
  InviteMemberPayload,
} from "@/features/companies/types/company.types";
import { getErrorMessage } from "@/lib/api/errors";
import { tokenStore } from "@/lib/api/token-store";

export const companyQueryKeys = {
  list: ["companies", "mine"] as const,
  detail: (id: number) => ["companies", id] as const,
  members: (id: number) => ["companies", id, "members"] as const,
  invitations: (id: number) => ["companies", id, "invitations"] as const,
  verificationDocs: (id: number) => ["companies", id, "verification-docs"] as const,
};

export function useMyCompaniesQuery(enabled = true) {
  return useQuery({
    queryKey: companyQueryKeys.list,
    enabled: enabled && tokenStore.hasSession(),
    queryFn: () => employerCompanyService.list(),
  });
}

export function useCompanyMembersQuery(companyId: number, enabled = true) {
  return useQuery({
    queryKey: companyQueryKeys.members(companyId),
    enabled: enabled && tokenStore.hasSession() && Number.isFinite(companyId) && companyId > 0,
    queryFn: () => employerCompanyService.listMembers(companyId),
  });
}

export function useCompanyInvitationsQuery(companyId: number, enabled = true) {
  return useQuery({
    queryKey: companyQueryKeys.invitations(companyId),
    enabled: enabled && tokenStore.hasSession() && Number.isFinite(companyId) && companyId > 0,
    queryFn: () => employerCompanyService.listInvitations(companyId),
  });
}

export function useCreateCompanyMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CompanyWritePayload) => employerCompanyService.create(payload),
    onSuccess: async () => {
      toast.success("شرکت ایجاد شد.");
      await queryClient.invalidateQueries({ queryKey: companyQueryKeys.list });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useUpdateCompanyMutation(companyId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: Partial<CompanyWritePayload>) =>
      employerCompanyService.update(companyId, payload),
    onSuccess: async () => {
      toast.success("اطلاعات شرکت ذخیره شد.");
      await queryClient.invalidateQueries({ queryKey: companyQueryKeys.list });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useSubmitCompanyMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (companyId: number) => employerCompanyService.submit(companyId),
    onSuccess: async () => {
      toast.success("شرکت برای بررسی ارسال شد.");
      await queryClient.invalidateQueries({ queryKey: companyQueryKeys.list });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useInviteMemberMutation(companyId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: InviteMemberPayload) => employerCompanyService.invite(companyId, payload),
    onSuccess: async () => {
      toast.success("دعوت‌نامه ارسال شد.");
      await queryClient.invalidateQueries({ queryKey: companyQueryKeys.invitations(companyId) });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useUpdateMemberRoleMutation(companyId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ memberId, role }: { memberId: number; role: CompanyMemberRole }) =>
      employerCompanyService.updateMemberRole(companyId, memberId, role),
    onSuccess: async () => {
      toast.success("نقش عضو به‌روزرسانی شد.");
      await queryClient.invalidateQueries({ queryKey: companyQueryKeys.members(companyId) });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useRemoveMemberMutation(companyId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (memberId: number) => employerCompanyService.removeMember(companyId, memberId),
    onSuccess: async () => {
      toast.success("عضو حذف شد.");
      await queryClient.invalidateQueries({ queryKey: companyQueryKeys.members(companyId) });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useVerificationDocsQuery(companyId: number, enabled = true) {
  return useQuery({
    queryKey: companyQueryKeys.verificationDocs(companyId),
    enabled: enabled && tokenStore.hasSession() && companyId > 0,
    queryFn: () => employerCompanyService.listVerificationDocs(companyId),
  });
}

export function useUploadVerificationDocMutation(companyId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: { label?: string; file: string }) =>
      employerCompanyService.uploadVerificationDoc(companyId, payload),
    onSuccess: async () => {
      toast.success("مدرک تأیید ثبت شد.");
      await queryClient.invalidateQueries({
        queryKey: companyQueryKeys.verificationDocs(companyId),
      });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
