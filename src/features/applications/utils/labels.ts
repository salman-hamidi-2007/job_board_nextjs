import type { ApplicationStatus } from "@/types/api";

export const applicationStatusLabels: Record<ApplicationStatus, string> = {
  applied: "ارسال‌شده",
  under_review: "در حال بررسی",
  shortlisted: "کوتاه‌لیست",
  interview: "مصاحبه",
  accepted: "پذیرفته‌شده",
  rejected: "رد شده",
  withdrawn: "انصراف",
  on_hold: "معلق",
};
