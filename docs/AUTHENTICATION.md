# Authentication

## Contract

Source of truth order:

1. Live Swagger: `http://127.0.0.1:8000/api/docs/`
2. OpenAPI schema: `http://127.0.0.1:8000/api/schema/`
3. Backend handoff docs

## Hybrid session (access + HttpOnly refresh)

| Item | Storage |
|---|---|
| Access JWT | Memory (`tokenStore`) + `Authorization: Bearer` |
| Refresh JWT | HttpOnly cookie `refresh_token` (not `sessionStorage`) |
| CSRF | `GET /auth/csrf/` → cookie + optional `{csrfToken}`; send `X-CSRFToken` |
| UX cookies | `internmatch.has_session` + `internmatch.account_type` (optimistic redirects only) |

Cookie-based mutating auth calls (`/auth/token/refresh/`, `/auth/logout/`, `/auth/logout-all/`) require:

- `credentials: 'include'` (`withCredentials: true` on Axios)
- `X-CSRFToken` header after `ensureCsrfToken()`

Temporary compat: body `{ "refresh": "..." }` without CSRF still works if a legacy token exists; FE clears `sessionStorage` key `internmatch.refresh` after migration.

## Endpoints used by frontend

| Method | Path | Purpose |
|---|---|---|
| POST | `/api/v1/auth/register/` | Register intern/employer |
| POST | `/api/v1/auth/login/` | Login — may return tokens **or** `{requires_2fa,temp_token}` |
| GET | `/api/v1/auth/csrf/` | Prime CSRF cookie/token |
| POST | `/api/v1/auth/token/refresh/` | Rotate access from HttpOnly cookie |
| POST | `/api/v1/auth/logout/` | Logout current session |
| POST | `/api/v1/auth/logout-all/` | Revoke all sessions |
| GET | `/api/v1/auth/me/` | Current user (`User` — no `is_superuser`) |
| POST | `/api/v1/auth/verify-email/` | Confirm email |
| POST | `/api/v1/auth/resend-verification/` | Resend verification |
| POST | `/api/v1/auth/password/reset/` | Request reset |
| POST | `/api/v1/auth/password/reset/confirm/` | Confirm reset |
| GET | `/api/v1/auth/sessions/` | List devices |
| DELETE | `/api/v1/auth/sessions/{id}/` | Revoke device |
| POST | `/api/v1/auth/2fa/setup/` | Start TOTP setup |
| POST | `/api/v1/auth/2fa/confirm/` | Confirm setup → recovery codes |
| POST | `/api/v1/auth/2fa/disable/` | Disable 2FA |
| POST | `/api/v1/auth/2fa/verify/` | Second step of login |

## Session restore

`AuthProvider` on boot:

1. If UX session cookie / prior access suggests a session and access is missing → CSRF + cookie refresh
2. `GET /auth/me/` → hydrate React Query `["auth","me"]`
3. On failure → clear client session

## UI guards

- `GuestOnly` on login/register/forgot/reset
- `RequireAuth` on dashboard layouts
- `RequireSuperAdmin` probes `GET /admin/overview/`
- `src/proxy.ts` optimistic redirects via UX cookies
- `/auth/two-factor` skipped from auth bounce so 2FA challenge can complete

## CORS note

API must allow credentials from the FE origin (e.g. `http://localhost:3000`) with proper `SameSite` cookie settings for local hybrid auth.
