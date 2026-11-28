"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { reportService } from "@/features/reports/services/report.service";
import type { CreateReportPayload } from "@/features/reports/types/report.types";
import { getErrorMessage } from "@/lib/api/errors";

export function useCreateReportMutation() {
  return useMutation({
    mutationFn: (payload: CreateReportPayload) => reportService.create(payload),
    onSuccess: () => toast.success("گزارش ثبت شد."),
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
