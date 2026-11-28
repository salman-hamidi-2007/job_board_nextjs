"use client";

import { useMutation, useQueries, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { applicationService } from "@/features/applications/services/application.service";
import type { Application } from "@/features/applications/types/application.types";
import { useCompanyOpportunitiesQuery } from "@/features/opportunities/hooks/use-employer-opportunities";
import { useActiveCompany } from "@/features/organization/context/company-workspace";
import { getErrorMessage } from "@/lib/api/errors";
import { tokenStore } from "@/lib/api/token-store";
import type { ApplicationStatus } from "@/types/api";

export const employerApplicationQueryKeys = {
  byOpportunity: (opportunityId: number) => ["applications", "opportunity", opportunityId] as const,
  notes: (applicationId: number) => ["applications", applicationId, "notes"] as const,
  interviews: (applicationId: number) => ["applications", applicationId, "interviews"] as const,
};

export function useEmployerApplicationsBundle() {
  const { companyId, isLoading: companyLoading, error: companyError } = useActiveCompany();
  const opportunitiesQuery = useCompanyOpportunitiesQuery(companyId, companyId > 0);
  const opportunities = opportunitiesQuery.data ?? [];

  const applicationQueries = useQueries({
    queries: opportunities.map((opportunity) => ({
      queryKey: employerApplicationQueryKeys.byOpportunity(opportunity.id),
      enabled: tokenStore.hasSession(),
      queryFn: () => applicationService.listByOpportunity(opportunity.id),
    })),
  });

  const applications: (Application & { opportunity_slug?: string })[] = applicationQueries.flatMap(
    (query, index) =>
      (query.data ?? []).map((item) => ({
        ...item,
        opportunity_slug: opportunities[index]?.slug,
      })),
  );

  const isLoading =
    companyLoading ||
    opportunitiesQuery.isLoading ||
    applicationQueries.some((query) => query.isLoading);

  const error =
    companyError ||
    opportunitiesQuery.error ||
    applicationQueries.find((query) => query.error)?.error;

  return {
    companyId,
    opportunities,
    applications,
    isLoading,
    error,
  };
}

export function useChangeApplicationStatusMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      applicationId,
      status,
      note,
      rejection_reason,
    }: {
      applicationId: number;
      status: ApplicationStatus;
      note?: string;
      rejection_reason?: string;
    }) => applicationService.changeStatus(applicationId, { status, note, rejection_reason }),
    onSuccess: async () => {
      toast.success("وضعیت درخواست به‌روز شد.");
      await queryClient.invalidateQueries({ queryKey: ["applications"] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useApplicationNotesQuery(applicationId: number, enabled = true) {
  return useQuery({
    queryKey: employerApplicationQueryKeys.notes(applicationId),
    enabled: enabled && tokenStore.hasSession() && applicationId > 0,
    queryFn: () => applicationService.listNotes(applicationId),
  });
}

export function useAddApplicationNoteMutation(applicationId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: string) => applicationService.addNote(applicationId, body),
    onSuccess: async () => {
      toast.success("یادداشت اضافه شد.");
      await queryClient.invalidateQueries({
        queryKey: employerApplicationQueryKeys.notes(applicationId),
      });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useApplicationInterviewsQuery(applicationId: number, enabled = true) {
  return useQuery({
    queryKey: employerApplicationQueryKeys.interviews(applicationId),
    enabled: enabled && tokenStore.hasSession() && applicationId > 0,
    queryFn: () => applicationService.listInterviews(applicationId),
  });
}

export function useCreateInterviewMutation(applicationId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: { scheduled_at: string; location_or_link?: string; notes?: string }) =>
      applicationService.createInterview(applicationId, payload),
    onSuccess: async () => {
      toast.success("مصاحبه زمان‌بندی شد.");
      await queryClient.invalidateQueries({
        queryKey: employerApplicationQueryKeys.interviews(applicationId),
      });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
