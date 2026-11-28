import type { AccountType } from "@/types/api";

export interface EmployerProfile {
  id: number;
  email: string;
  account_type: AccountType;
  first_name: string;
  last_name: string;
  job_title: string;
  phone: string;
  about: string;
  updated_at: string;
}

export type EmployerProfileUpdate = Partial<
  Pick<EmployerProfile, "first_name" | "last_name" | "job_title" | "phone" | "about">
>;
