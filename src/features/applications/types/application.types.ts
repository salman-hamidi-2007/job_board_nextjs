import type { ApplicationStatus } from "@/types/api";

export interface Application {
  id: number;
  opportunity: number;
  opportunity_title: string;
  company_name: string;
  applicant: number;
  applicant_email: string;
  resume: number;
  resume_title: string;
  cover_letter: string;
  status: ApplicationStatus;
  rejection_reason: string;
  created_at: string;
  updated_at: string;
}

export interface ApplyPayload {
  opportunity_id: number;
  resume_id?: number;
  cover_letter?: string;
}

export interface ApplicationStatusHistory {
  id: number;
  from_status: string;
  to_status: string;
  changed_by_email: string;
  note: string;
  created_at: string;
}
