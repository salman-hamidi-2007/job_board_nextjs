import { apiRequest } from "@/lib/api/client";
import type { InternProfile, InternProfileUpdate } from "@/features/profiles/types/profile.types";

export const internProfileService = {
  get() {
    return apiRequest<InternProfile>({
      method: "GET",
      url: "/intern/profile/",
    });
  },

  update(payload: InternProfileUpdate) {
    return apiRequest<InternProfile>({
      method: "PATCH",
      url: "/intern/profile/",
      data: payload,
    });
  },
};
