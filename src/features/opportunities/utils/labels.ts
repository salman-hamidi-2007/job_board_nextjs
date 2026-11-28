import type { ExperienceLevel, OpportunityType, RemoteType } from "@/types/api";
import type { EmploymentType } from "@/features/opportunities/types/opportunity.types";

export const opportunityTypeLabels: Record<OpportunityType, string> = {
  internship: "کارآموزی",
  job: "شغلی",
  project: "پروژه‌ای",
};

export const remoteTypeLabels: Record<RemoteType, string> = {
  onsite: "حضوری",
  remote: "دورکاری",
  hybrid: "ترکیبی",
};

export const experienceLevelLabels: Record<ExperienceLevel, string> = {
  intern: "کارآموز",
  junior: "جونیور",
  mid: "میان‌سطح",
  senior: "ارشد",
  any: "بدون محدودیت",
};

export const employmentTypeLabels: Record<EmploymentType, string> = {
  full_time: "تمام‌وقت",
  part_time: "پاره‌وقت",
  contract: "قراردادی",
  internship: "کارآموزی",
  project: "پروژه‌ای",
  freelance: "فریلنس",
};
