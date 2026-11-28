# PRD — InternMatch

## هدف محصول
ایجاد یک Job Board هوشمند برای کارآموزی/شغل/پروژه با Matching و امنیت حساب قابل ارائه در رزومه.

## MVP باید داشته باشد
- Custom User + account_type (intern/employer)
- Auth: ثبت‌نام، تأیید ایمیل، JWT، sessions، rate limit، TOTP
- پروفایل کارآموز با Profile Completion
- شرکت + تأیید Super Admin + اعضا + دعوت‌نامه
- Opportunity با سه نوع: internship / job / project
- رزومه (ساخت + PDF خصوصی)
- درخواست همکاری + تاریخچه وضعیت
- Matching Engine امتیازدهی + Celery
- اعلان in-app + email + Telegram
- API ادمین پایه + Audit برای اقدامات حساس

## خارج از MVP (V2)
- Semantic matching / NLP استخراج مهارت از PDF
- Messaging کامل، Reviews شرکت، Analytics پیشرفته
- Elasticsearch، Microservices

## معیار پذیرش MVP
ده سناریوی end-to-end در `docs/ROADMAP.md` باید بدون شکست کار کنند.

## قیود فنی
- Modular Monolith: Django + DRF + PostgreSQL
- Frontend جدا: Next.js (ریپوی دیگر)
- فایل‌های حساس در storage خصوصی
- همه مجوزها در Backend
