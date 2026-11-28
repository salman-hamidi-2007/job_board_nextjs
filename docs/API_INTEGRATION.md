# API Integration

## Base URL

```env
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000
```

Client requests go to `${NEXT_PUBLIC_API_BASE_URL}/api/v1` with `withCredentials: true`.

## Pagination

Runtime lists use DRF envelopes:

```json
{ "count": N, "next": "...", "previous": null, "results": [...] }
```

Query: `?page=&page_size=` (max 100). Helpers in `src/lib/api/pagination.ts` (`normalizeList`, `listQuery`) also accept legacy raw arrays during schema lag.

## Auth

See `docs/AUTHENTICATION.md` — Bearer access + HttpOnly refresh + CSRF.

## Feature notes

| Area | Paths |
|---|---|
| Public companies | `GET /companies/`, `GET /companies/by-slug/{slug}/` |
| Employer companies | `GET /companies/mine/`, verification-docs |
| Admin settings | `GET/PUT /admin/settings/` (+ legacy matching config) |
| Reports | `POST /reports/` |
| Resume download | `GET /resumes/{id}/download-link/` |
| 2FA | `/auth/2fa/*` |

## Error mapping

Unchanged — see `src/lib/api/errors.ts` (`ApiError` + Persian messages).
