# Frontend Handoff — InternMatch

این سند مشخص می‌کند برای پیاده‌سازی **Next.js + TypeScript** دقیقاً کدام مستندات Backend را بخوانی و از کجا شروع کنی.

## ۱) منبع حقیقت API

1. **Swagger زنده (اولویت اول):** `http://127.0.0.1:8000/api/docs/`
2. **OpenAPI schema:** `http://127.0.0.1:8000/api/schema/`
3. [`docs/04-api/API.md`](04-api/API.md) — نقشه endpointها
4. [`docs/04-api/AUTHENTICATION.md`](04-api/AUTHENTICATION.md) — JWT / verify / sessions

> برای تایپ‌ها و request/response، از schema/Swagger کپی کن؛ مستندات متنی فقط راهنما هستند.

## ۲) مستندات محصول و نقش‌ها (الزامی برای UX)

| سند | چرا لازم است |
|---|---|
| [`01-product/PROJECT_OVERVIEW.md`](01-product/PROJECT_OVERVIEW.md) | تعریف محصول و بازیگران |
| [`01-product/PRD.md`](01-product/PRD.md) | محدوده MVP |
| [`01-product/USER_STORIES.md`](01-product/USER_STORIES.md) | سناریوهای صفحه |
| [`05-modules/USER_ROLES.md`](05-modules/USER_ROLES.md) | تفاوت account_type و نقش سازمانی |
| [`05-modules/COMPANY_MANAGEMENT.md`](05-modules/COMPANY_MANAGEMENT.md) | فلو تأیید شرکت |
| [`05-modules/OPPORTUNITIES.md`](05-modules/OPPORTUNITIES.md) | انواع و وضعیت آگهی |
| [`05-modules/APPLICATION_FLOW.md`](05-modules/APPLICATION_FLOW.md) | وضعیت درخواست‌ها |
| [`05-modules/MATCHING_ENGINE.md`](05-modules/MATCHING_ENGINE.md) | نمایش امتیاز و skills |
| [`05-modules/NOTIFICATIONS.md`](05-modules/NOTIFICATIONS.md) | تنظیمات اعلان و تلگرام |

## ۳) امنیت فرانت (حتماً رعایت شود)

| سند | نکته |
|---|---|
| [`06-security/SECURITY.md`](06-security/SECURITY.md) | توکن‌ها، CORS، عدم اعتماد به UI برای authz |
| [`.env.example`](../.env.example) | فقط `NEXT_PUBLIC_API_BASE_URL` در فرانت؛ هیچ secret بک‌اند را در فرانت نگذار |

قوانین عملی:
- Access/Refresh را امن نگه دار (ترجیح: memory + refresh rotation؛ اگر cookie شد CSRF را درست پیاده کن)
- `account_type` و نقش سازمانی را فقط برای UI استفاده کن؛ تصمیم نهایی همیشه از API می‌آید
- نقش manager/admin را از پاسخ register/login جعل نکن

## ۴) صفحات پیشنهادی Next.js (هم‌تراز Backend)

### Public
- `/` `/opportunities` `/opportunities/[slug]` `/companies/[slug]` `/login` `/register`

### Intern dashboard — `/dashboard/intern/...`
- profile, resumes, opportunities, recommendations, applications, saved, notifications, telegram, security

### Employer dashboard — `/dashboard/employer/...`
- profile, company, members, invitations, opportunities, applications, interviews, notifications, security

### Admin — `/dashboard/admin/...`
- overview, users, companies, verifications, opportunities, reports, audit-logs, matching settings

## ۵) قراردادهای مهم API برای فرانت

### Auth
- `POST /api/v1/auth/register/` فقط `intern|employer`
- در local ممکن است `debug_verification_token` برگردد (فقط dev)
- `Authorization: Bearer <access>`
- `POST /api/v1/auth/token/refresh/`

### Profiles
- Intern: `GET/PATCH /api/v1/intern/profile/` (+ `completion_percent`)
- Employer: `GET/PATCH /api/v1/employer/profile/`

### Companies
- CRUD/list: `/api/v1/companies/`
- submit: `POST /companies/{id}/submit/`
- invite/accept: `/companies/{id}/invitations/`, `/companies/invitations/accept/`
- admin review: `/api/v1/admin/companies/{id}/review/`

### Opportunities
- public list/search: `GET /api/v1/opportunities/?q=&type=&skill=`
- detail: `GET /api/v1/opportunities/by-slug/{slug}/`
- employer create: `POST /api/v1/opportunities/company/{company_id}/`
- publish: `POST /api/v1/opportunities/{id}/publish/`

### Resumes & Applications
- resumes: `/api/v1/resumes/`
- apply: `POST /api/v1/applications/`
- employer applicants: `GET /api/v1/applications/opportunity/{opportunity_id}/`
- status: `POST /api/v1/applications/{id}/status/`
- history: `GET /api/v1/applications/{id}/history/`

### Matching & Notifications
- recommendations: `GET /api/v1/matching/recommendations/`
- notifications: `GET /api/v1/notifications/`
- telegram connect: `POST /api/v1/notifications/telegram/connect/`

### Admin
- overview: `GET /api/v1/admin/overview/`
- audit: `GET /api/v1/audit/logs/`

## ۶) وضعیت‌های enum که UI باید بداند

- User.status: `pending_email|active|suspended|deactivated`
- Company.status: `draft|pending_review|approved|rejected|needs_correction|suspended`
- Opportunity.status: `draft|pending_review|published|paused|closed|archived`
- Application.status: `applied|under_review|shortlisted|interview|accepted|rejected|withdrawn|on_hold`
- Opportunity.type: `internship|job|project`

## ۷) پیشنهاد استک فرانت

- Next.js (App Router) + TypeScript
- TanStack Query برای API state
- Zod برای validation فرم‌ها هم‌تراز serializerها
- تولید type از OpenAPI (اختیاری ولی توصیه‌شده)

## ۸) چک‌لیست قبل از شروع کدنویسی فرانت

- [ ] Backend روی `:8000` بالا است و `/health/` = ok
- [ ] Swagger باز می‌شود
- [ ] یک intern و یک employer با فلو کامل تست شده
- [ ] `NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000`
- [ ] CORS در `.env` بک‌اند دامنه فرانت را دارد (`CORS_ALLOWED_ORIGINS`)
