import type { AccountType, CompanyStatus, OpportunityStatus, UserStatus } from "@/types/api";

export type CompanyReviewDecision = "approve" | "reject" | "needs_correction";

export type OpportunityReviewDecision = "approve" | "reject";

export type ReportStatus = "open" | "under_review" | "resolved" | "dismissed";

export type ResolveReportStatus = "under_review" | "resolved" | "dismissed";

export type ReportTargetType = "opportunity" | "company" | "user" | "application";

export type ReportReason = "spam" | "fraud" | "inappropriate" | "misleading" | "other";

export interface AdminUser {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  account_type: AccountType;
  status: UserStatus;
  is_active: boolean;
  is_staff: boolean;
  is_superuser: boolean;
  date_joined: string;
}

export interface SetUserStatusPayload {
  status: UserStatus;
}

export interface ReviewCompanyPayload {
  decision: CompanyReviewDecision;
  reason?: string;
}

export interface ReviewOpportunityPayload {
  decision: OpportunityReviewDecision;
  reason?: string;
}

export interface AdminReport {
  id: number;
  reporter_email: string;
  target_type: ReportTargetType;
  target_id: string;
  reason: ReportReason;
  details: string;
  status: ReportStatus;
  created_at: string;
  updated_at: string;
}

export interface ResolveReportPayload {
  status: ResolveReportStatus;
  notes?: string;
}

export interface AuditLog {
  id: number;
  actor_email: string;
  action: string;
  target_type: string;
  target_id: string;
  metadata: unknown;
  ip_address: string | null;
  created_at: string;
}

export interface MatchingConfig {
  weights: Record<string, number>;
  min_score_to_notify: number;
}

export interface AdminSettingsResponse {
  matching: Record<string, unknown>;
  security: Record<string, unknown>;
  features: Record<string, unknown>;
}

/** Writable subset — OpenAPI AdminSettings (matching tunables). */
export interface AdminSettingsWrite {
  weights?: Record<string, number>;
  min_score_to_notify?: number;
}

/** OpenAPI documents an empty body; tolerate a loose stats object. */
export type AdminOverview = Record<string, number | string | boolean | null | undefined>;

export interface AdminCompanySummary {
  id: number;
  name: string;
  slug: string;
  status: CompanyStatus;
  industry: string;
  city: string;
  country: string;
  contact_email: string;
  rejection_reason: string;
  created_at: string;
  updated_at: string;
}

export interface AdminOpportunitySummary {
  id: number;
  title: string;
  slug: string;
  company: number;
  company_name: string;
  opportunity_type: string;
  status: OpportunityStatus;
  location: string;
  rejection_reason: string;
  created_at: string;
  updated_at: string;
}
