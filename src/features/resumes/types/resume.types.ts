export interface ResumeEducation {
  id: number;
  school: string;
  degree: string;
  field_of_study: string;
  start_date: string | null;
  end_date: string | null;
  description: string;
}

export interface ResumeExperience {
  id: number;
  company: string;
  title: string;
  start_date: string | null;
  end_date: string | null;
  is_current: boolean;
  description: string;
}

export interface ResumeProject {
  id: number;
  name: string;
  url: string;
  description: string;
  technologies: string[];
}

export interface ResumeCertificate {
  id: number;
  name: string;
  issuer: string;
  issue_date: string | null;
  credential_url: string;
}

export interface Resume {
  id: number;
  title: string;
  summary: string;
  skills: string[];
  is_default: boolean;
  has_file: boolean;
  educations: ResumeEducation[];
  experiences: ResumeExperience[];
  projects: ResumeProject[];
  certificates: ResumeCertificate[];
  created_at: string;
  updated_at: string;
}

export interface ResumeWritePayload {
  title: string;
  summary?: string;
  skills?: string[];
  is_default?: boolean;
}

export interface ResumeDownloadLink {
  download_url: string;
  expires_in_seconds: number;
}

export type EducationWritePayload = Omit<ResumeEducation, "id">;
export type ExperienceWritePayload = Omit<ResumeExperience, "id">;
export type ProjectWritePayload = Omit<ResumeProject, "id">;
export type CertificateWritePayload = Omit<ResumeCertificate, "id">;
