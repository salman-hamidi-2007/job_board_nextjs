import type { AccountType } from "@/types/api";

export type Availability = "available" | "open" | "unavailable";

export type CollaborationType = "internship" | "full_time" | "part_time" | "project" | "any";

export interface ProfileLanguage {
  name: string;
  level: string;
}

export interface InternProfile {
  id: number;
  email: string;
  account_type: AccountType;
  first_name: string;
  last_name: string;
  headline: string;
  about: string;
  field_of_study: string;
  university: string;
  education_level: string;
  city: string;
  country: string;
  github_url: string;
  linkedin_url: string;
  website_url: string;
  collaboration_type: CollaborationType | "";
  expected_salary_min: number | null;
  expected_salary_max: number | null;
  availability: Availability;
  skills: string[];
  soft_skills: string[];
  languages: ProfileLanguage[];
  completion_percent: number;
  updated_at: string;
}

export type InternProfileUpdate = Partial<
  Pick<
    InternProfile,
    | "first_name"
    | "last_name"
    | "headline"
    | "about"
    | "field_of_study"
    | "university"
    | "education_level"
    | "city"
    | "country"
    | "github_url"
    | "linkedin_url"
    | "website_url"
    | "collaboration_type"
    | "expected_salary_min"
    | "expected_salary_max"
    | "availability"
    | "skills"
    | "soft_skills"
    | "languages"
  >
>;
