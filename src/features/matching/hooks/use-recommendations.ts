"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { matchingService } from "@/features/matching/services/matching.service";
import { getErrorMessage } from "@/lib/api/errors";
import { tokenStore } from "@/lib/api/token-store";

export const matchingQueryKeys = {
  recommendations: ["matching", "recommendations"] as const,
};

export function useRecommendationsQuery(enabled = true) {
  return useQuery({
    queryKey: matchingQueryKeys.recommendations,
    enabled: enabled && tokenStore.hasSession(),
    queryFn: () => matchingService.listRecommendations(),
    staleTime: 60_000,
  });
}

export function useRefreshRecommendationsMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => matchingService.refresh(),
    onSuccess: async (result) => {
      const count = typeof result?.matches === "number" ? result.matches : null;
      toast.success(count == null ? "تطبیق به‌روز شد." : `تطبیق به‌روز شد (${count} مورد).`);
      await queryClient.invalidateQueries({ queryKey: matchingQueryKeys.recommendations });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
