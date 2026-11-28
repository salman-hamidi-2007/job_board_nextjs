import { dashboardRoutes } from "@/constants/routes";
import type { AppShellNavItem } from "@/components/layouts/app-shell";

export const internNavItems: AppShellNavItem[] = [
  { href: dashboardRoutes.intern.root, label: "نمای کلی" },
  { href: dashboardRoutes.intern.profile, label: "پروفایل" },
  { href: dashboardRoutes.intern.resumes, label: "رزومه" },
  { href: dashboardRoutes.intern.opportunities, label: "فرصت‌ها" },
  { href: dashboardRoutes.intern.recommendations, label: "پیشنهادها" },
  { href: dashboardRoutes.intern.applications, label: "درخواست‌ها" },
  { href: dashboardRoutes.intern.saved, label: "ذخیره‌شده‌ها" },
  { href: dashboardRoutes.intern.notifications, label: "اعلان‌ها" },
  { href: dashboardRoutes.intern.security, label: "امنیت" },
];

export const employerNavItems: AppShellNavItem[] = [
  { href: dashboardRoutes.employer.root, label: "نمای کلی" },
  { href: dashboardRoutes.employer.profile, label: "پروفایل" },
  { href: dashboardRoutes.employer.company, label: "شرکت" },
  { href: dashboardRoutes.employer.members, label: "اعضا" },
  { href: dashboardRoutes.employer.invitations, label: "دعوت‌نامه‌ها" },
  { href: dashboardRoutes.employer.opportunities, label: "فرصت‌ها" },
  { href: dashboardRoutes.employer.applications, label: "متقاضیان" },
  { href: dashboardRoutes.employer.interviews, label: "مصاحبه‌ها" },
  { href: dashboardRoutes.employer.notifications, label: "اعلان‌ها" },
  { href: dashboardRoutes.employer.security, label: "امنیت" },
];

export const organizationNavItems: AppShellNavItem[] = [
  { href: dashboardRoutes.organization.root, label: "نمای کلی" },
  { href: dashboardRoutes.organization.members, label: "اعضا" },
  { href: dashboardRoutes.organization.invitations, label: "دعوت‌نامه‌ها" },
  { href: dashboardRoutes.organization.opportunities, label: "فرصت‌ها" },
  { href: dashboardRoutes.organization.applications, label: "متقاضیان" },
  { href: dashboardRoutes.organization.interviews, label: "مصاحبه‌ها" },
  { href: dashboardRoutes.organization.notifications, label: "اعلان‌ها" },
  { href: dashboardRoutes.organization.security, label: "امنیت" },
];

export const adminNavItems: AppShellNavItem[] = [
  { href: dashboardRoutes.admin.root, label: "نمای کلی" },
  { href: dashboardRoutes.admin.users, label: "کاربران" },
  { href: dashboardRoutes.admin.companies, label: "شرکت‌ها" },
  { href: dashboardRoutes.admin.verifications, label: "تأیید شرکت" },
  { href: dashboardRoutes.admin.opportunities, label: "فرصت‌ها" },
  { href: dashboardRoutes.admin.reports, label: "گزارش‌ها" },
  { href: dashboardRoutes.admin.auditLogs, label: "لاگ‌ها" },
  { href: dashboardRoutes.admin.matching, label: "تطبیق" },
  { href: dashboardRoutes.admin.settings, label: "تنظیمات" },
];
