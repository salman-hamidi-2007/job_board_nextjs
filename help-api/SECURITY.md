# Security Checklist — InternMatch

Mandatory for MVP. Permissions are enforced in the **backend only**.

---

## Authentication & sessions

| Control | Requirement |
|---|---|
| Password storage | Django password hashers only; never plaintext |
| Custom user | `AbstractBaseUser` + `PermissionsMixin`; email as username |
| JWT access | Short-lived (default 15 min, configurable) |
| JWT refresh | Rotation + blacklist after rotation |
| Token reuse | Reuse of blacklisted refresh → revoke related `DeviceSession` |
| Device sessions | Bind refresh token family to session; user can revoke one or all |
| Logout | Blacklist refresh; optional logout-all |
| Email verification | Account starts `pending_email`; limited actions until `active` |
| Password reset | Time-limited single-use tokens |
| 2FA (TOTP) | Required for employer + super admin; optional for intern |
| Recovery codes | One-time, hashed at rest; shown once on enable |
| TOTP secret | Encrypted at rest; inactive until confirm step succeeds |

## Brute force

| Control | Requirement |
|---|---|
| Failure tracking | `LoginAttempt` by email + IP |
| Lockout | After `LOGIN_MAX_FAILURES` (env); lock `LOGIN_LOCKOUT_SECONDS` |
| Backoff | Progressive delay after threshold |
| Error messages | Non-enumerating (“Invalid credentials”) — never reveal if email exists |
| Tunables | All thresholds via settings/env, not hardcoded |

## Authorization

| Control | Requirement |
|---|---|
| Account type | Only `intern` / `employer` at public register |
| Org roles | On `CompanyMember` only — not a global User.role |
| Object scope | Company managers act only within their company |
| Super admin | `is_superuser` for platform-wide actions |
| IDOR | Always filter by ownership / membership in services |
| Admin APIs | Separate `/api/v1/admin/` + `IsSuperAdmin` |

## Files & PII

| Control | Requirement |
|---|---|
| Resume storage | Private (S3-compatible or private media); not world-readable |
| Download | Short-lived signed URL after authz check |
| Upload validation | Size cap + real MIME/content sniffing — not extension alone |
| Company docs | Private; only admin / company managers |
| Logging | No PII dumps; redact tokens and secrets |

## HTTP / API

| Control | Requirement |
|---|---|
| CORS | Allowlist only (`CORS_ALLOWED_ORIGINS`) |
| CSRF | If cookies used for JWT, enable CSRF; Bearer-in-header is default |
| HTTPS | Forced in production settings |
| HSTS / headers | Enabled in `config/settings/production.py` |
| Rate limit | Auth endpoints + sensitive writes |
| Schema | Do not expose internal debug in production |

## Notifications

| Control | Requirement |
|---|---|
| Telegram link | User-initiated start + one-time connect token |
| Dedupe | `NotificationDelivery` unique on event + channel |
| Preferences | Honor user channel toggles + min match score + daily cap |

## Audit

| Control | Requirement |
|---|---|
| Sensitive actions | Company approve/reject, opportunity publish, status changes, role changes |
| Log fields | actor, action, target type/id, metadata, IP, timestamp |
| Immutability | Append-only audit rows |

## Secrets management

- `.env` never committed; ship `.env.example` only
- `SECRET_KEY`, DB, Redis, SMTP, Telegram bot token, storage keys via env
- Rotate bot tokens and JWT signing key with a documented procedure (Phase 8)

## Pre-merge checklist (developer)

- [ ] No secrets in diff
- [ ] New endpoint has permission class
- [ ] Object-level authz in service
- [ ] Status transitions validated
- [ ] File upload path validated
- [ ] Celery task does not trust client input blindly
- [ ] Tests cover denied access (403/401)
