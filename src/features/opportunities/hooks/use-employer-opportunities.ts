"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import {
  employerOpportunityService,
  type OpportunityLifecycleStatus,
  type OpportunityWritePayload,
} from "@/features/opportunities/services/employer-opportunity.service";
import { getErrorMessage } from "@/lib/api/errors";
import { tokenStore } from "@/lib/api/token-store";

export const employerOpportunityQueryKeys = {
  byCompany: (companyId: number) => ["opportunities", "company", companyId] as const,
};

export function useCompanyOpportunitiesQuery(companyId: number, enabled = true) {
  return useQuery({
    queryKey: employerOpportunityQueryKeys.byCompany(companyId),
    enabled: enabled && tokenStore.hasSession() && companyId > 0,
    queryFn: () => employerOpportunityService.listByCompany(companyId),
  });
}

export function useCreateOpportunityMutation(companyId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: OpportunityWritePayload) =>
      employerOpportunityService.create(companyId, payload),
    onSuccess: async () => {
      toast.success("فرصت ایجاد شد.");
      await queryClient.invalidateQueries({
        queryKey: employerOpportunityQueryKeys.byCompany(companyId),
      });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useSubmitOpportunityMutation(companyId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (opportunityId: number) => employerOpportunityService.submit(opportunityId),
    onSuccess: async () => {
      toast.success("فرصت برای بررسی ارسال شد.");
      await queryClient.invalidateQueries({
        queryKey: employerOpportunityQueryKeys.byCompany(companyId),
      });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function usePublishOpportunityMutation(companyId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (opportunityId: number) => employerOpportunityService.publish(opportunityId),
    onSuccess: async () => {
      toast.success("فرصت منتشر شد.");
      await queryClient.invalidateQueries({
        queryKey: employerOpportunityQueryKeys.byCompany(companyId),
      });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useChangeOpportunityStatusMutation(companyId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      opportunityId,
      status,
    }: {
      opportunityId: number;
      status: OpportunityLifecycleStatus;
    }) => employerOpportunityService.changeStatus(opportunityId, status),
    onSuccess: async (_data, variables) => {
      const labels: Record<OpportunityLifecycleStatus, string> = {
        published: "منتشر شد",
        paused: "متوقف شد",
        closed: "بسته شد",
        archived: "بایگانی شد",
      };
      toast.success(`فرصت ${labels[variables.status]}.`);
      await queryClient.invalidateQueries({
        queryKey: employerOpportunityQueryKeys.byCompany(companyId),
      });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
