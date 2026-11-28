# Testing

## Tooling (Phase 10)

| Layer | Tool | Command |
|---|---|---|
| Unit | Vitest + Testing Library | `npm run test` / `npm run test:watch` |
| E2E smoke | Playwright | `npm run test:e2e` |
| Gate | typecheck + lint + format + unit | `npm run check` |

E2E uses the system Chrome channel (`channel: "chrome"`) to avoid Playwright CDN browser downloads.

```bash
npm run build
npm run test:e2e
```

The Playwright webServer reuses an existing server on `http://127.0.0.1:3000` when present, otherwise runs `npm run start` (build first).

## Unit coverage (MVP)

- `src/lib/api/normalize.test.ts` — empty OpenAPI body helpers
- `src/lib/api/errors.test.ts` — HTTP → `ApiError` + Persian messages
- `src/features/auth/utils/dashboard-path.test.ts` — account routing + safe `next`
- `src/lib/api/session-cookie.test.ts` — UX cookie parsing

## E2E smoke

`e2e/public-smoke.spec.ts`:

- Home brand render
- `/opportunities` and `/companies` controlled shell (no 5xx)
- Login form fields
- Unauthenticated `/dashboard/intern` → `/auth/login?next=…`

Full auth/CRUD E2E against live backend accounts is a follow-up once stable fixtures exist.

## Priorities for later

1. Auth forms + apply dialog component tests
2. Employer opportunity status mutations
3. Admin gate (`RequireSuperAdmin`)
4. Authenticated Playwright happy paths
