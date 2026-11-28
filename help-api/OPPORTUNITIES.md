# ماژول فرصت‌ها (Opportunities)

## انواع
`internship` | `job` | `project` — یک مدل `Opportunity`

## وضعیت
`draft` → `pending_review` → `published` → `paused` | `closed`  
قابلیت archive / extend / report

## فیلدهای کلیدی
title, slug, company, type, description, requirements, skills, experience_level, salary_min/max, location, remote_type, employment_type, deadline, capacity, status

## جستجو
PostgreSQL Full-Text Search در Phase 4 (`services/search.py`). Elasticsearch در V2.

## Side effect
با publish موفق → `matching.tasks.recompute_matches_for_opportunity`
