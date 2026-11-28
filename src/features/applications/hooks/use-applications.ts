"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { applicationService } from "@/features/applications/services/application.service";
import type { ApplyPayload } from "@/features/applications/types/application.types";
import { getErrorMessage } from "@/lib/api/errors";
import { tokenStore } from "@/lib/api/token-store";

export const applicationQueryKeys = {
  all: ["applications"] as const,
  detail: (id: number) => ["applications", id] as const,
  history: (id: number) => ["applications", id, "history"] as const,
};

export function useApplicationsQuery(enabled = true) {
  return useQuery({
    queryKey: applicationQueryKeys.all,
    enabled: enabled && tokenStore.hasSession(),
    queryFn: () => applicationService.list(),
  });
}

export function useApplicationQuery(applicationId: number, enabled = true) {
  return useQuery({
    queryKey: applicationQueryKeys.detail(applicationId),
    enabled: enabled && tokenStore.hasSession() && Number.isFinite(applicationId),
    queryFn: () => applicationService.get(applicationId),
  });
}

export function useApplicationHistoryQuery(applicationId: number, enabled = true) {
  return useQuery({
    queryKey: applicationQueryKeys.history(applicationId),
    enabled: enabled && tokenStore.hasSession() && Number.isFinite(applicationId),
    queryFn: () => applicationService.history(applicationId),
  });
}

export function useApplyMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ApplyPayload) => applicationService.apply(payload),
    onSuccess: async () => {
      toast.success("درخواست ارسال شد.");
      await queryClient.invalidateQueries({ queryKey: applicationQueryKeys.all });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useWithdrawApplicationMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (applicationId: number) => applicationService.withdraw(applicationId),
    onSuccess: async (_data, applicationId) => {
      toast.success("درخواست لغو شد.");
      await queryClient.invalidateQueries({ queryKey: applicationQueryKeys.all });
      await queryClient.invalidateQueries({
        queryKey: applicationQueryKeys.detail(applicationId),
      });
      await queryClient.invalidateQueries({
        queryKey: applicationQueryKeys.history(applicationId),
      });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
