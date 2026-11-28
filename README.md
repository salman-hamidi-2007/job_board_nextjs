# InternMatch Frontend

فرانت‌اند پلتفرم InternMatch — کاریابی، کارآموزی و تطبیق هوشمند میان کارجویان، کارفرمایان و سازمان‌ها.

## تکنولوژی‌ها

- Next.js 16 (App Router) + React 19 + TypeScript Strict
- Tailwind CSS v4
- TanStack Query, Axios, Zod, Zustand
- next-themes, Sonner, date-fns

## پیش‌نیازها

- Node.js 20+ (تست‌شده با Node 26)
- npm
- Backend InternMatch روی `http://127.0.0.1:8000` برای یکپارچه‌سازی API

## نصب

```bash
npm install
cp .env.example .env.local
```

## اجرا

```bash
npm run dev
```

اپ روی [http://localhost:3000](http://localhost:3000) در دسترس است.

## Environment Variables

نگاه کنید به [docs/ENVIRONMENT_VARIABLES.md](docs/ENVIRONMENT_VARIABLES.md) و `.env.example`.

حداقل:

```env
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## دستورات کیفیت

```bash
npm run typecheck
npm run lint
npm run format:check
npm run build
npm run check
```

## ساختار

جزئیات در [docs/PROJECT_STRUCTURE.md](docs/PROJECT_STRUCTURE.md).

خلاصه:

- `src/app` — Route Groups عمومی، احراز هویت، داشبورد
- `src/features` — منطق دامنه
- `src/lib/api` — HTTP client و مدیریت خطا/توکن
- `docs/` — معماری و استانداردها
- `help-api/` — مستندات handoff بک‌اند (مرجع)

## مستندات

- [FRONTEND_ARCHITECTURE.md](docs/FRONTEND_ARCHITECTURE.md)
- [API_INTEGRATION.md](docs/API_INTEGRATION.md)
- [AUTHENTICATION.md](docs/AUTHENTICATION.md)
- [DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md)
- [DEVELOPMENT_ROADMAP.md](docs/DEVELOPMENT_ROADMAP.md)

## وضعیت توسعه

- Phase 1 — Foundation: انجام شد
- Phase 2 — Design System: انجام شد
- Phase 3 — Public website (Home / Opportunities / Companies / SEO): انجام شد
- Phase 4 — Authentication UI + session restore: انجام شد
- Phase 5 — Intern dashboard: انجام شد
- Phase 6 — Employer dashboard: انجام شد
- Phase 7 — Organization management: انجام شد
- Phase 8 — Super Admin: انجام شد
- Phase 9 — Integration hardening vs OpenAPI: انجام شد
- Phase 10 — QA, E2E, performance, security review: انجام شد
- Sync قرارداد بک‌اند (CSRF/HttpOnly، 2FA، pagination، companies، settings، reports/resume): انجام شد

تست‌ها: `npm run test` · E2E: `npm run test:e2e` · گیت: `npm run check`

پیش‌نمایش کامپوننت‌ها: `/design-system`

## مشارکت

1. Conventional Commits
2. قبل از PR: `npm run check` و `npm run build`
3. فرضیات API را فقط از OpenAPI زنده بگیر
