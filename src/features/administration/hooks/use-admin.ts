"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { adminService } from "@/features/administration/services/admin.service";
import type {
  AdminSettingsWrite,
  MatchingConfig,
  ResolveReportPayload,
  ReviewCompanyPayload,
  ReviewOpportunityPayload,
  SetUserStatusPayload,
} from "@/features/administration/types/admin.types";
import { ApiError, getErrorMessage } from "@/lib/api/errors";
import { tokenStore } from "@/lib/api/token-store";

export const adminQueryKeys = {
  access: ["admin", "access"] as const,
  overview: ["admin", "overview"] as const,
  users: ["admin", "users"] as const,
  companies: ["admin", "companies"] as const,
  opportunities: ["admin", "opportunities"] as const,
  reports: ["admin", "reports"] as const,
  auditLogs: ["admin", "audit-logs"] as const,
  matching: ["admin", "matching"] as const,
  settings: ["admin", "settings"] as const,
};

export function useAdminAccessQuery(enabled = true) {
  return useQuery({
    queryKey: adminQueryKeys.access,
    enabled: enabled && tokenStore.hasSession(),
    queryFn: () => adminService.overview(),
    retry: false,
    staleTime: 60_000,
  });
}

export function useAdminOverviewQuery(enabled = true) {
  return useQuery({
    queryKey: adminQueryKeys.overview,
    enabled: enabled && tokenStore.hasSession(),
    queryFn: () => adminService.overview(),
  });
}

export function useAdminUsersQuery(enabled = true) {
  return useQuery({
    queryKey: adminQueryKeys.users,
    enabled: enabled && tokenStore.hasSession(),
    queryFn: () => adminService.listUsers(),
  });
}

export function useSetUserStatusMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ userId, payload }: { userId: number; payload: SetUserStatusPayload }) =>
      adminService.setUserStatus(userId, payload),
    onSuccess: async () => {
      toast.success("وضعیت کاربر به‌روزرسانی شد.");
      await queryClient.invalidateQueries({ queryKey: adminQueryKeys.users });
      await queryClient.invalidateQueries({ queryKey: adminQueryKeys.overview });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useAdminCompaniesQuery(enabled = true) {
  return useQuery({
    queryKey: adminQueryKeys.companies,
    enabled: enabled && tokenStore.hasSession(),
    queryFn: () => adminService.listCompanies(),
  });
}

export function useReviewCompanyMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ companyId, payload }: { companyId: number; payload: ReviewCompanyPayload }) =>
      adminService.reviewCompany(companyId, payload),
    onSuccess: async () => {
      toast.success("بررسی شرکت ثبت شد.");
      await queryClient.invalidateQueries({ queryKey: adminQueryKeys.companies });
      await queryClient.invalidateQueries({ queryKey: adminQueryKeys.overview });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useSuspendCompanyMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (companyId: number) => adminService.suspendCompany(companyId),
    onSuccess: async () => {
      toast.success("شرکت معلق شد.");
      await queryClient.invalidateQueries({ queryKey: adminQueryKeys.companies });
      await queryClient.invalidateQueries({ queryKey: adminQueryKeys.overview });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useAdminOpportunitiesQuery(enabled = true) {
  return useQuery({
    queryKey: adminQueryKeys.opportunities,
    enabled: enabled && tokenStore.hasSession(),
    queryFn: () => adminService.listOpportunities(),
  });
}

export function useReviewOpportunityMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      opportunityId,
      payload,
    }: {
      opportunityId: number;
      payload: ReviewOpportunityPayload;
    }) => adminService.reviewOpportunity(opportunityId, payload),
    onSuccess: async () => {
      toast.success("بررسی فرصت ثبت شد.");
      await queryClient.invalidateQueries({ queryKey: adminQueryKeys.opportunities });
      await queryClient.invalidateQueries({ queryKey: adminQueryKeys.overview });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useAdminReportsQuery(enabled = true) {
  return useQuery({
    queryKey: adminQueryKeys.reports,
    enabled: enabled && tokenStore.hasSession(),
    queryFn: () => adminService.listReports(),
  });
}

export function useResolveReportMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ reportId, payload }: { reportId: number; payload: ResolveReportPayload }) =>
      adminService.resolveReport(reportId, payload),
    onSuccess: async () => {
      toast.success("گزارش به‌روزرسانی شد.");
      await queryClient.invalidateQueries({ queryKey: adminQueryKeys.reports });
      await queryClient.invalidateQueries({ queryKey: adminQueryKeys.overview });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useAdminAuditLogsQuery(enabled = true) {
  return useQuery({
    queryKey: adminQueryKeys.auditLogs,
    enabled: enabled && tokenStore.hasSession(),
    queryFn: () => adminService.listAuditLogs(),
  });
}

export function useMatchingConfigQuery(enabled = true) {
  return useQuery({
    queryKey: adminQueryKeys.matching,
    enabled: enabled && tokenStore.hasSession(),
    queryFn: () => adminService.getMatchingConfig(),
  });
}

export function useUpdateMatchingConfigMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: MatchingConfig) => adminService.updateMatchingConfig(payload),
    onSuccess: async () => {
      toast.success("پیکربندی تطبیق ذخیره شد.");
      await queryClient.invalidateQueries({ queryKey: adminQueryKeys.matching });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useRefreshMatchingMutation() {
  return useMutation({
    mutationFn: () => adminService.refreshMatching(),
    onSuccess: () => toast.success("به‌روزرسانی تطبیق آغاز شد."),
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useAdminSettingsQuery(enabled = true) {
  return useQuery({
    queryKey: adminQueryKeys.settings,
    enabled: enabled && tokenStore.hasSession(),
    queryFn: () => adminService.getSettings(),
  });
}

export function useUpdateAdminSettingsMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: AdminSettingsWrite) => adminService.updateSettings(payload),
    onSuccess: async () => {
      toast.success("تنظیمات ذخیره شد.");
      await queryClient.invalidateQueries({ queryKey: adminQueryKeys.settings });
      await queryClient.invalidateQueries({ queryKey: adminQueryKeys.matching });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function isAdminForbidden(error: unknown): boolean {
  return error instanceof ApiError && (error.status === 403 || error.code === "forbidden");
}
