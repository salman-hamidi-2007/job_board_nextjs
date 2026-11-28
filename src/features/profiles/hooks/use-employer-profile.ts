"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { employerProfileService } from "@/features/profiles/services/employer-profile.service";
import type { EmployerProfileUpdate } from "@/features/profiles/types/employer-profile.types";
import { getErrorMessage } from "@/lib/api/errors";
import { tokenStore } from "@/lib/api/token-store";

export const employerProfileQueryKeys = {
  me: ["profiles", "employer"] as const,
};

export function useEmployerProfileQuery(enabled = true) {
  return useQuery({
    queryKey: employerProfileQueryKeys.me,
    enabled: enabled && tokenStore.hasSession(),
    queryFn: () => employerProfileService.get(),
  });
}

export function useUpdateEmployerProfileMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: EmployerProfileUpdate) => employerProfileService.update(payload),
    onSuccess: (profile) => {
      queryClient.setQueryData(employerProfileQueryKeys.me, profile);
      toast.success("پروفایل ذخیره شد.");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
