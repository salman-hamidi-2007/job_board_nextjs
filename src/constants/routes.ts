export const publicRoutes = {
  home: "/",
  opportunities: "/opportunities",
  opportunityDetail: (slug: string) => `/opportunities/${slug}`,
  companies: "/companies",
  companyDetail: (slug: string) => `/companies/${slug}`,
  about: "/about",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
} as const;

export const authRoutes = {
  login: "/auth/login",
  register: "/auth/register",
  verifyEmail: "/auth/verify-email",
  forgotPassword: "/auth/forgot-password",
  resetPassword: "/auth/reset-password",
  twoFactor: "/auth/two-factor",
  twoFactorSetup: "/auth/two-factor/setup",
  accountActivation: "/auth/account-activation",
  acceptInvitation: "/auth/accept-invitation",
} as const;

export const dashboardRoutes = {
  intern: {
    root: "/dashboard/intern",
    profile: "/dashboard/intern/profile",
    resumes: "/dashboard/intern/resumes",
    opportunities: "/dashboard/intern/opportunities",
    recommendations: "/dashboard/intern/recommendations",
    applications: "/dashboard/intern/applications",
    saved: "/dashboard/intern/saved",
    notifications: "/dashboard/intern/notifications",
    security: "/dashboard/intern/security",
  },
  employer: {
    root: "/dashboard/employer",
    profile: "/dashboard/employer/profile",
    company: "/dashboard/employer/company",
    members: "/dashboard/employer/members",
    invitations: "/dashboard/employer/invitations",
    opportunities: "/dashboard/employer/opportunities",
    applications: "/dashboard/employer/applications",
    interviews: "/dashboard/employer/interviews",
    notifications: "/dashboard/employer/notifications",
    security: "/dashboard/employer/security",
  },
  organization: {
    root: "/dashboard/organization",
    members: "/dashboard/organization/members",
    invitations: "/dashboard/organization/invitations",
    opportunities: "/dashboard/organization/opportunities",
    applications: "/dashboard/organization/applications",
    interviews: "/dashboard/organization/interviews",
    notifications: "/dashboard/organization/notifications",
    security: "/dashboard/organization/security",
  },
  admin: {
    root: "/dashboard/admin",
    users: "/dashboard/admin/users",
    companies: "/dashboard/admin/companies",
    verifications: "/dashboard/admin/verifications",
    opportunities: "/dashboard/admin/opportunities",
    reports: "/dashboard/admin/reports",
    auditLogs: "/dashboard/admin/audit-logs",
    matching: "/dashboard/admin/matching",
    settings: "/dashboard/admin/settings",
  },
} as const;

export const systemRoutes = {
  forbidden: "/forbidden",
} as const;
