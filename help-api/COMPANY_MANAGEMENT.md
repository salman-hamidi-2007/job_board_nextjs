# ماژول مدیریت شرکت

## وضعیت شرکت
`draft` → `pending_review` → `approved` | `rejected` | `needs_correction`  
همچنین: `suspended`

## قابلیت‌ها
- ایجاد و ویرایش اطلاعات شرکت
- آپلود مدارک احراز (private)
- دعوت عضو با token + expiry + status
- تغییر نقش عضو / حذف عضو
- فقط شرکت `approved` می‌تواند آگهی عمومی publish کند

## فایل‌ها
`apps/companies/models/*` → `services/*` → `api/*`  
جزئیات مسیر: `docs/00-MODULE_MAP.md`
