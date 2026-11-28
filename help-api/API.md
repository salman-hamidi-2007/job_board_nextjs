# API Map — `/api/v1/`

OpenAPI: `/api/docs/` (drf-spectacular).

## Auth — `/api/v1/auth/`

| Method | Path | Purpose |
|---|---|---|
| POST | `/register/` | Register intern/employer |
| POST | `/login/` | Login (may require 2FA step) |
| POST | `/token/refresh/` | Refresh JWT |
| POST | `/logout/` | Logout current session |
| POST | `/logout-all/` | Revoke all sessions |
| POST | `/verify-email/` | Confirm email |
| POST | `/resend-verification/` | Resend email |
| POST | `/password/reset/` | Request reset |
| POST | `/password/reset/confirm/` | Confirm reset |
| GET | `/sessions/` | List device sessions |
| DELETE | `/sessions/{id}/` | Revoke session |
| POST | `/2fa/setup/` | Begin TOTP |
| POST | `/2fa/confirm/` | Confirm TOTP |
| POST | `/2fa/disable/` | Disable TOTP |

## Intern — `/api/v1/intern/`
`profile/`, `profile/skills/`, `resumes/`, `opportunities/`, `recommendations/`, `applications/`, `saved-opportunities/`, `notifications/`

## Employer — `/api/v1/employer/`
`profile/`, `companies/`, `companies/{id}/members/`, `companies/{id}/invitations/`, `opportunities/`, `opportunities/{id}/applications/`, `applications/{id}/status/`, `applications/{id}/notes/`, `interviews/`

## Shared resources
- `/api/v1/companies/`
- `/api/v1/opportunities/`
- `/api/v1/resumes/`
- `/api/v1/applications/`
- `/api/v1/matching/`
- `/api/v1/notifications/`
- `/api/v1/admin/`
- `/api/v1/audit/`

جزئیات auth: `AUTHENTICATION.md`. مسیر فایل‌ها: `docs/00-MODULE_MAP.md`.
