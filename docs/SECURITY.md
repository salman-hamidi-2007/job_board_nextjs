# Security

Frontend security posture after hybrid auth + CSRF sync.

## Tokens & session

| Item | Approach |
|---|---|
| Access JWT | In-memory only (`tokenStore`) |
| Refresh JWT | HttpOnly cookie (`refresh_token`) — not readable by JS |
| CSRF | `GET /auth/csrf/` + `X-CSRFToken` on cookie refresh/logout |
| UX cookies | `has_session` / `account_type` — `SameSite=Lax`, `Secure` on HTTPS |
| Authz | Backend enforces permissions; UI guards optimistic only |

## Route guards

- `src/proxy.ts` — optimistic redirects
- `RequireAuth` / `RequireSuperAdmin`
- `isSafeNextPath` blocks open redirects

## HTTP hardening

`next.config.ts`:

- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: DENY`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

## XSS surface

- No `dangerouslySetInnerHTML` / `eval` in `src/`
- User content as React text nodes

## Residual risks

- UX cookies can be spoofed (redirect only)
- Cross-site cookie + CORS misconfiguration breaks refresh
