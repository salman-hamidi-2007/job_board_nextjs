# Routing

## Public (`(public)`)

- `/`
- `/opportunities`
- `/opportunities/[slug]`
- `/companies`
- `/companies/[slug]`
- `/about`
- `/contact`
- `/privacy`
- `/terms`

## Auth (`(auth)`)

- `/auth/login`
- `/auth/register`
- `/auth/verify-email`
- `/auth/forgot-password`
- `/auth/reset-password`
- `/auth/two-factor`
- `/auth/two-factor/setup`
- `/auth/account-activation`
- `/auth/accept-invitation`

## Dashboards

### Intern (`/dashboard/intern`)

- `/dashboard/intern` — overview
- `/dashboard/intern/profile`
- `/dashboard/intern/resumes`
- `/dashboard/intern/resumes/[resumeId]`
- `/dashboard/intern/opportunities`
- `/dashboard/intern/recommendations`
- `/dashboard/intern/applications`
- `/dashboard/intern/applications/[applicationId]`
- `/dashboard/intern/saved`
- `/dashboard/intern/notifications`
- `/dashboard/intern/security`

### Employer (`/dashboard/employer`)

- `/dashboard/employer` — overview
- `/dashboard/employer/profile`
- `/dashboard/employer/company`
- `/dashboard/employer/members`
- `/dashboard/employer/invitations`
- `/dashboard/employer/opportunities`
- `/dashboard/employer/applications`
- `/dashboard/employer/applications/[applicationId]`
- `/dashboard/employer/interviews`
- `/dashboard/employer/notifications`
- `/dashboard/employer/security`

### Organization (`/dashboard/organization`)

Manager-focused workspace over the same company APIs (active company context + role gates):

- `/dashboard/organization`
- `/dashboard/organization/members`
- `/dashboard/organization/invitations`
- `/dashboard/organization/opportunities`
- `/dashboard/organization/applications`
- `/dashboard/organization/applications/[applicationId]`
- `/dashboard/organization/interviews`
- `/dashboard/organization/notifications`
- `/dashboard/organization/security`
- Auth helper: `/auth/accept-invitation`

### Admin (`/dashboard/admin`)

Superuser-only (`RequireSuperAdmin` probes `GET /admin/overview/`):

- `/dashboard/admin`
- `/dashboard/admin/users`
- `/dashboard/admin/companies`
- `/dashboard/admin/verifications`
- `/dashboard/admin/opportunities`
- `/dashboard/admin/reports`
- `/dashboard/admin/audit-logs`
- `/dashboard/admin/matching`
- `/dashboard/admin/settings` — admin settings (`GET/PUT /admin/settings/`)

## System

- `/forbidden`
- App Router `not-found` / `error` / `global-error`

## Guards

- `src/proxy.ts` is reserved for optimistic UX redirects only (`internmatch.has_session` / `account_type` cookies)
- Client guards: `GuestOnly`, `RequireAuth` (role-aware for intern/employer), `RequireSuperAdmin` (admin)
- Never treat frontend checks as authorization
- Dashboard pages set `robots: noindex`
- Security pages: `/dashboard/intern/security`, `/dashboard/employer/security`
