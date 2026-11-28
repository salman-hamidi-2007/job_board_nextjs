# Authentication — InternMatch

## Flow overview

1. **Register** → user `pending_email` → verification email
2. **Verify** → `active`
3. **Login** → if 2FA enabled, return intermediate challenge → TOTP/recovery → tokens
4. **Access token** short-lived; **Refresh** rotated + blacklisted
5. Each successful login/refresh updates or creates `DeviceSession`

## Account status vs company status
User can be `active` while company is still `pending_review`. Publishing is gated by company status in services.

## Registration rules
Body may include `account_type` only as `intern` or `employer`.  
Manager/admin roles are never accepted from public API.

## 2FA policy (MVP)
| Account | Policy |
|---|---|
| Intern | Optional |
| Employer | Required before sensitive employer actions (enforce Phase 2/3) |
| Super Admin | Required |

## Error messaging
Login failures always return a generic authentication error (no email enumeration).

## Implementation files
See Module Map → Accounts / Auth.
