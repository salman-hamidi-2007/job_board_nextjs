export const ACCOUNT_TYPES = ["intern", "employer"] as const;

export type AccountType = (typeof ACCOUNT_TYPES)[number];

export const COMPANY_MEMBER_ROLES = ["member", "manager"] as const;

export type CompanyMemberRole = (typeof COMPANY_MEMBER_ROLES)[number];

export const PLATFORM_ROLES = [
  "intern",
  "employer",
  "organization_manager",
  "super_admin",
] as const;

export type PlatformRole = (typeof PLATFORM_ROLES)[number];
