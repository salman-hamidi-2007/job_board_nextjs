# Frontend Architecture — InternMatch

## Stack

- Next.js 16 App Router (React 19, React Compiler)
- TypeScript Strict
- Tailwind CSS v4 (CSS-first tokens)
- TanStack Query (server state)
- Axios (HTTP)
- Zod (validation)
- Zustand (UI-only global state)
- next-themes + Sonner

## Principles

- Server Components by default; `"use client"` only for interactivity
- Feature-based modules under `src/features/`
- Backend (Django REST) is the source of truth for authz and business rules
- Live OpenAPI (`/api/schema/`) overrides markdown handoff docs when they disagree

## Boundaries

| Concern | Location |
|---|---|
| Routes / layouts | `src/app/` |
| Feature API + schemas + types | `src/features/<feature>/` |
| Shared UI primitives | `src/components/` |
| HTTP client / errors / tokens | `src/lib/api/` |
| Env & app config | `src/config/` |
| Cross-cutting types | `src/types/` |
| Route & role constants | `src/constants/` |

## Auth model

- `Authorization: Bearer <access>` (memory)
- Refresh in HttpOnly cookie + CSRF (`docs/AUTHENTICATION.md`)
- Single-flight refresh on `401` with `withCredentials`
- `GET /api/v1/auth/me/` for session restore
- UI role routing is optimistic only; API enforces permissions

## Lists

Prefer DRF `{ count, next, previous, results }` via `normalizeList` (`src/lib/api/pagination.ts`).

## Next.js 16 Cache Components

`cacheComponents` and `partialPrefetching` are enabled in `next.config.ts`.

- Await dynamic `params` **inside** `<Suspense>` so routes keep a static shell
- Prefer static `metadata` until real data-driven `generateMetadata` is ready
- Use `src/proxy.ts` (not legacy `middleware.ts`) for optimistic UX only

## Phase roadmap

1. Foundation — Done
2. Design System (shadcn/ui) — Done
3. Public website — Done
4. Authentication UI — Done
5. Intern dashboard — Done
6. Employer dashboard — Done
7. Organization management — Done
8. Super Admin — Done
9. Integration hardening vs OpenAPI — Done (see `docs/API_INTEGRATION.md` drift table)
10. QA / E2E / performance / security — Done (see `docs/TESTING.md`, `docs/SECURITY.md`)
