import { apiRequest } from "@/lib/api/client";
import type {
  EmployerProfile,
  EmployerProfileUpdate,
} from "@/features/profiles/types/employer-profile.types";

export const employerProfileService = {
  get() {
    return apiRequest<EmployerProfile>({
      method: "GET",
      url: "/employer/profile/",
    });
  },

  update(payload: EmployerProfileUpdate) {
    return apiRequest<EmployerProfile>({
      method: "PATCH",
      url: "/employer/profile/",
      data: payload,
    });
  },
};
