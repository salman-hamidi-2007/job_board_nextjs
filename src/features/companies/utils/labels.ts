import type {
  CompanyInvitationStatus,
  CompanyMemberRole,
  CompanySize,
} from "@/features/companies/types/company.types";
import type { CompanyStatus } from "@/types/api";

export const companyStatusLabels: Record<CompanyStatus, string> = {
  draft: "پیش‌نویس",
  pending_review: "در انتظار بررسی",
  approved: "تأییدشده",
  rejected: "رد شده",
  needs_correction: "نیاز به اصلاح",
  suspended: "معلق",
};

export const companySizeLabels: Record<Exclude<CompanySize, "">, string> = {
  "1-10": "۱ تا ۱۰",
  "11-50": "۱۱ تا ۵۰",
  "51-200": "۵۱ تا ۲۰۰",
  "201-500": "۲۰۱ تا ۵۰۰",
  "500+": "بیش از ۵۰۰",
};

export const memberRoleLabels: Record<CompanyMemberRole, string> = {
  member: "عضو",
  manager: "مدیر",
};

export const invitationStatusLabels: Record<CompanyInvitationStatus, string> = {
  pending: "در انتظار",
  accepted: "پذیرفته‌شده",
  revoked: "لغوشده",
  expired: "منقضی",
};
