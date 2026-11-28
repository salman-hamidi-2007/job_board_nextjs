# ماژول Matching Engine

## هدف
پیشنهاد فرصت متناسب با پروفایل/رزومه بدون LLM در MVP.

## وزن‌های پیش‌فرض (قابل تنظیم در MatchingConfiguration / settings)
| معیار | وزن |
|---|---|
| Skills | 40 |
| Experience | 20 |
| Education | 10 |
| Location | 10 |
| Employment type | 10 |
| Preferences | 10 |

## خروجی JobMatch
score، matched_skills، missing_skills، reasons، algorithm_version، is_notified  
Unique(intern, opportunity)

## Triggers (Celery)
1. Publish فرصت
2. تغییر پروفایل/رزومه کارآموز
3. Admin refresh

## فایل‌ها
`apps/matching/services/engine.py`, `tasks.py`, `models/job_match.py`
