import { apiRequest } from "@/lib/api/client";
import { listQuery, normalizeList } from "@/lib/api/pagination";
import type {
  CertificateWritePayload,
  EducationWritePayload,
  ExperienceWritePayload,
  ProjectWritePayload,
  Resume,
  ResumeCertificate,
  ResumeDownloadLink,
  ResumeEducation,
  ResumeExperience,
  ResumeProject,
  ResumeWritePayload,
} from "@/features/resumes/types/resume.types";

export const resumeService = {
  async list() {
    const raw = await apiRequest<unknown>({
      method: "GET",
      url: "/resumes/",
      params: listQuery({ pageSize: 100 }),
    });
    return normalizeList<Resume>(raw);
  },

  get(resumeId: number) {
    return apiRequest<Resume>({
      method: "GET",
      url: `/resumes/${resumeId}/`,
    });
  },

  create(payload: ResumeWritePayload) {
    return apiRequest<Resume>({
      method: "POST",
      url: "/resumes/",
      data: payload,
    });
  },

  update(resumeId: number, payload: ResumeWritePayload) {
    return apiRequest<Resume>({
      method: "PATCH",
      url: `/resumes/${resumeId}/`,
      data: payload,
    });
  },

  remove(resumeId: number) {
    return apiRequest<void>({
      method: "DELETE",
      url: `/resumes/${resumeId}/`,
    });
  },

  getDownloadLink(resumeId: number) {
    return apiRequest<ResumeDownloadLink>({
      method: "GET",
      url: `/resumes/${resumeId}/download-link/`,
    });
  },

  addEducation(resumeId: number, payload: EducationWritePayload) {
    return apiRequest<ResumeEducation>({
      method: "POST",
      url: `/resumes/${resumeId}/educations/`,
      data: payload,
    });
  },

  addExperience(resumeId: number, payload: ExperienceWritePayload) {
    return apiRequest<ResumeExperience>({
      method: "POST",
      url: `/resumes/${resumeId}/experiences/`,
      data: payload,
    });
  },

  addProject(resumeId: number, payload: ProjectWritePayload) {
    return apiRequest<ResumeProject>({
      method: "POST",
      url: `/resumes/${resumeId}/projects/`,
      data: payload,
    });
  },

  addCertificate(resumeId: number, payload: CertificateWritePayload) {
    return apiRequest<ResumeCertificate>({
      method: "POST",
      url: `/resumes/${resumeId}/certificates/`,
      data: payload,
    });
  },
};
