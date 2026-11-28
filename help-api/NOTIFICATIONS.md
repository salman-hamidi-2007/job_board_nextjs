# ماژول اعلان‌ها

## کانال‌ها
1. In-app (`Notification` + read/unread)
2. Email (Celery + SMTP)
3. Telegram (پس از اتصال کاربر)

## اتصال تلگرام
token یک‌بارمصرف → کاربر `/start` در ربات → ذخیره chat_id

## Preferences
per-event × email/telegram toggles، حداقل امتیاز matching، سقف روزانه، mute

## Dedupe
`NotificationDelivery`: event_id + channel + status + sent_at  
ارسال تکراری ممنوع مگر سیاست resend صریح

## فایل‌ها
`apps/notifications/services/dispatcher.py`, `telegram.py`, `tasks.py`
