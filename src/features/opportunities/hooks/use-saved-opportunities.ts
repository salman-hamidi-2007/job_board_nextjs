"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { opportunityClientService } from "@/features/opportunities/services/opportunity-client.service";
import { savedOpportunityService } from "@/features/opportunities/services/saved-opportunity.service";
import type { OpportunityListParams } from "@/features/opportunities/types/opportunity.types";
import { getErrorMessage } from "@/lib/api/errors";
import { tokenStore } from "@/lib/api/token-store";

export const opportunityQueryKeys = {
  list: (params: OpportunityListParams = {}) => ["opportunities", "list", params] as const,
  skills: ["opportunities", "skills"] as const,
  saved: ["opportunities", "saved"] as const,
};

export function useOpportunitiesQuery(params: OpportunityListParams = {}, enabled = true) {
  return useQuery({
    queryKey: opportunityQueryKeys.list(params),
    enabled,
    queryFn: () => opportunityClientService.list(params),
  });
}

export function useOpportunitySkillsQuery(enabled = true) {
  return useQuery({
    queryKey: opportunityQueryKeys.skills,
    enabled,
    queryFn: () => opportunityClientService.listSkills(),
  });
}

export function useSavedOpportunitiesQuery(enabled = true) {
  return useQuery({
    queryKey: opportunityQueryKeys.saved,
    enabled: enabled && tokenStore.hasSession(),
    queryFn: () => savedOpportunityService.list(),
  });
}

export function useSaveOpportunityMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (opportunityId: number) => savedOpportunityService.save(opportunityId),
    onSuccess: async () => {
      toast.success("فرصت ذخیره شد.");
      await queryClient.invalidateQueries({ queryKey: opportunityQueryKeys.saved });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useUnsaveOpportunityMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (opportunityId: number) => savedOpportunityService.unsave(opportunityId),
    onSuccess: async () => {
      toast.success("فرصت از ذخیره‌شده‌ها حذف شد.");
      await queryClient.invalidateQueries({ queryKey: opportunityQueryKeys.saved });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
