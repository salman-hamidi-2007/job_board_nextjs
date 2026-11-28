"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { internProfileService } from "@/features/profiles/services/intern-profile.service";
import type { InternProfileUpdate } from "@/features/profiles/types/profile.types";
import { getErrorMessage } from "@/lib/api/errors";
import { tokenStore } from "@/lib/api/token-store";

export const profileQueryKeys = {
  intern: ["profiles", "intern"] as const,
};

export function useInternProfileQuery(enabled = true) {
  return useQuery({
    queryKey: profileQueryKeys.intern,
    enabled: enabled && tokenStore.hasSession(),
    queryFn: () => internProfileService.get(),
  });
}

export function useUpdateInternProfileMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: InternProfileUpdate) => internProfileService.update(payload),
    onSuccess: (profile) => {
      queryClient.setQueryData(profileQueryKeys.intern, profile);
      toast.success("پروفایل ذخیره شد.");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}
