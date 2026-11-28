# Development Roadmap

| Phase | Focus | Status |
|---|---|---|
| 1–10 | Product FE phases | Done |
| Sync | Backend contract (CSRF, 2FA, pagination, companies, settings, reports/resume) | Done |

## Backend contract sync (completed)

- HttpOnly refresh + CSRF (`withCredentials`, `X-CSRFToken`)
- Pagination `normalizeList` across services
- Public companies + `mine/` + verification-docs
- 2FA setup/confirm/disable/verify + login challenge
- Admin settings panel
- `POST /reports/` + resume download-link UI

## Optional follow-ups

- Authenticated Playwright fixtures / broader E2E
- Server-driven public opportunity pagination UI (beyond page_size=100 + client filters)
- openapi-typescript codegen once schemas fully document pagination envelopes
