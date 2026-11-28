"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { resumeService } from "@/features/resumes/services/resume.service";
import type {
  CertificateWritePayload,
  EducationWritePayload,
  ExperienceWritePayload,
  ProjectWritePayload,
  ResumeWritePayload,
} from "@/features/resumes/types/resume.types";
import { getErrorMessage } from "@/lib/api/errors";
import { tokenStore } from "@/lib/api/token-store";

export const resumeQueryKeys = {
  all: ["resumes"] as const,
  detail: (id: number) => ["resumes", id] as const,
};

export function useResumesQuery(enabled = true) {
  return useQuery({
    queryKey: resumeQueryKeys.all,
    enabled: enabled && tokenStore.hasSession(),
    queryFn: () => resumeService.list(),
  });
}

export function useResumeQuery(resumeId: number, enabled = true) {
  return useQuery({
    queryKey: resumeQueryKeys.detail(resumeId),
    enabled: enabled && tokenStore.hasSession() && Number.isFinite(resumeId),
    queryFn: () => resumeService.get(resumeId),
  });
}

export function useCreateResumeMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ResumeWritePayload) => resumeService.create(payload),
    onSuccess: async () => {
      toast.success("رزومه ساخته شد.");
      await queryClient.invalidateQueries({ queryKey: resumeQueryKeys.all });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useResumeDownloadLinkMutation() {
  return useMutation({
    mutationFn: (resumeId: number) => resumeService.getDownloadLink(resumeId),
    onSuccess: (data) => {
      if (typeof window !== "undefined" && data.download_url) {
        window.open(data.download_url, "_blank", "noopener,noreferrer");
      }
      toast.success("لینک دانلود آماده شد.");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useUpdateResumeMutation(resumeId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ResumeWritePayload) => resumeService.update(resumeId, payload),
    onSuccess: async (resume) => {
      toast.success("رزومه به‌روزرسانی شد.");
      queryClient.setQueryData(resumeQueryKeys.detail(resumeId), resume);
      await queryClient.invalidateQueries({ queryKey: resumeQueryKeys.all });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useDeleteResumeMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (resumeId: number) => resumeService.remove(resumeId),
    onSuccess: async () => {
      toast.success("رزومه حذف شد.");
      await queryClient.invalidateQueries({ queryKey: resumeQueryKeys.all });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

function useInvalidateResume(resumeId: number) {
  const queryClient = useQueryClient();
  return async () => {
    await queryClient.invalidateQueries({ queryKey: resumeQueryKeys.detail(resumeId) });
    await queryClient.invalidateQueries({ queryKey: resumeQueryKeys.all });
  };
}

export function useAddEducationMutation(resumeId: number) {
  const invalidate = useInvalidateResume(resumeId);
  return useMutation({
    mutationFn: (payload: EducationWritePayload) => resumeService.addEducation(resumeId, payload),
    onSuccess: async () => {
      toast.success("سوابق تحصیلی اضافه شد.");
      await invalidate();
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useAddExperienceMutation(resumeId: number) {
  const invalidate = useInvalidateResume(resumeId);
  return useMutation({
    mutationFn: (payload: ExperienceWritePayload) => resumeService.addExperience(resumeId, payload),
    onSuccess: async () => {
      toast.success("سابقه کاری اضافه شد.");
      await invalidate();
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useAddProjectMutation(resumeId: number) {
  const invalidate = useInvalidateResume(resumeId);
  return useMutation({
    mutationFn: (payload: ProjectWritePayload) => resumeService.addProject(resumeId, payload),
    onSuccess: async () => {
      toast.success("پروژه اضافه شد.");
      await invalidate();
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useAddCertificateMutation(resumeId: number) {
  const invalidate = useInvalidateResume(resumeId);
  return useMutation({
    mutationFn: (payload: CertificateWritePayload) =>
      resumeService.addCertificate(resumeId, payload),
    onSuccess: async () => {
      toast.success("گواهی اضافه شد.");
      await invalidate();
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
