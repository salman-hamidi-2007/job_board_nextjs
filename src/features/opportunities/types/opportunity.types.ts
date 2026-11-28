import type { ExperienceLevel, OpportunityStatus, OpportunityType, RemoteType } from "@/types/api";

export type EmploymentType =
  "full_time" | "part_time" | "contract" | "internship" | "project" | "freelance";

export interface OpportunitySkill {
  id: number;
  name: string;
  slug: string;
}

export interface OpportunityCategory {
  id: number;
  name: string;
  slug: string;
}

export interface Opportunity {
  id: number;
  company: number;
  company_name: string;
  company_slug: string;
  title: string;
  slug: string;
  opportunity_type: OpportunityType;
  category: number | null;
  category_name: string | null;
  description: string;
  requirements: string;
  experience_level: ExperienceLevel;
  salary_min: number | null;
  salary_max: number | null;
  location: string;
  remote_type: RemoteType;
  employment_type: EmploymentType;
  deadline: string | null;
  capacity: number;
  status: OpportunityStatus;
  rejection_reason: string;
  skills: OpportunitySkill[];
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface OpportunityListParams {
  q?: string;
  type?: OpportunityType;
  skill?: string;
  page?: number;
  pageSize?: number;
}

export type OpportunitySort = "newest" | "oldest" | "title";
