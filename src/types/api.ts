/**
 * Shared API primitives aligned with InternMatch Django OpenAPI.
 * Live schema is the source of truth: GET /api/schema/
 */

export type AccountType = "intern" | "employer";

export type UserStatus = "pending_email" | "active" | "suspended" | "deactivated";

export type CompanyStatus =
  "draft" | "pending_review" | "approved" | "rejected" | "needs_correction" | "suspended";

export type OpportunityType = "internship" | "job" | "project";

export type OpportunityStatus =
  "draft" | "pending_review" | "published" | "paused" | "closed" | "archived";

export type ApplicationStatus =
  | "applied"
  | "under_review"
  | "shortlisted"
  | "interview"
  | "accepted"
  | "rejected"
  | "withdrawn"
  | "on_hold";

export type RemoteType = "onsite" | "remote" | "hybrid";

export type ExperienceLevel = "intern" | "junior" | "mid" | "senior" | "any";

/** DRF-style pagination envelope (runtime contract). */
export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

/**
 * @deprecated Prefer `PaginatedResponse<T>` + `normalizeList`.
 * Kept as an alias during migration.
 */
export type ApiList<T> = T[] | PaginatedResponse<T>;

export type ApiFieldErrors = Record<string, string[] | string>;

export type ApiErrorCode =
  | "bad_request"
  | "unauthorized"
  | "forbidden"
  | "not_found"
  | "conflict"
  | "validation_error"
  | "rate_limited"
  | "server_error"
  | "network_error"
  | "timeout"
  | "unknown";

export interface ApiErrorShape {
  code: ApiErrorCode;
  status: number | null;
  message: string;
  fieldErrors?: ApiFieldErrors;
  details?: unknown;
}

export interface AuthTokens {
  access: string;
  /** Often omitted when refresh is HttpOnly cookie-only. */
  refresh?: string;
}

/**
 * OpenAPI `User` from `/auth/me/` (and register/verify).
 * Does not include `is_superuser` — that lives on admin `AdminUser` only.
 * Super-admin UI access is probed via `GET /admin/overview/`.
 */
export interface AuthUser {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  account_type: AccountType;
  status: UserStatus;
  date_joined: string;
}
