import type { AccountType, OpportunityStatus, UserStatus } from "@/types/api";
import type {
  CompanyReviewDecision,
  OpportunityReviewDecision,
  ReportReason,
  ReportStatus,
  ReportTargetType,
  ResolveReportStatus,
} from "@/features/administration/types/admin.types";

export const userStatusLabels: Record<UserStatus, string> = {
  pending_email: "در انتظار ایمیل",
  active: "فعال",
  suspended: "معلق",
  deactivated: "غیرفعال",
};

export const accountTypeLabels: Record<AccountType, string> = {
  intern: "کارآموز",
  employer: "کارفرما",
};

export const companyReviewDecisionLabels: Record<CompanyReviewDecision, string> = {
  approve: "تأیید",
  reject: "رد",
  needs_correction: "نیاز به اصلاح",
};

export const opportunityReviewDecisionLabels: Record<OpportunityReviewDecision, string> = {
  approve: "تأیید و انتشار",
  reject: "رد",
};

export const opportunityStatusLabels: Record<OpportunityStatus, string> = {
  draft: "پیش‌نویس",
  pending_review: "در انتظار بررسی",
  published: "منتشرشده",
  paused: "متوقف",
  closed: "بسته",
  archived: "بایگانی",
};

export const reportStatusLabels: Record<ReportStatus, string> = {
  open: "باز",
  under_review: "در حال بررسی",
  resolved: "حل‌شده",
  dismissed: "رد شده",
};

export const resolveReportStatusLabels: Record<ResolveReportStatus, string> = {
  under_review: "در حال بررسی",
  resolved: "حل‌شده",
  dismissed: "رد شده",
};

export const reportTargetTypeLabels: Record<ReportTargetType, string> = {
  opportunity: "فرصت",
  company: "شرکت",
  user: "کاربر",
  application: "درخواست",
};

export const reportReasonLabels: Record<ReportReason, string> = {
  spam: "اسپم",
  fraud: "کلاهبرداری",
  inappropriate: "نامناسب",
  misleading: "گمراه‌کننده",
  other: "سایر",
};

export const matchingWeightLabels: Record<string, string> = {
  skills: "مهارت‌ها",
  experience: "تجربه",
  location: "موقعیت",
  education: "تحصیلات",
  preferences: "ترجیحات",
};
