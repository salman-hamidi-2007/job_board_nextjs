import type { CreateReportPayload } from "@/features/reports/types/report.types";
import { apiRequest } from "@/lib/api/client";

export const reportService = {
  create(payload: CreateReportPayload) {
    return apiRequest<unknown>({
      method: "POST",
      url: "/reports/",
      data: payload,
    });
  },
};
