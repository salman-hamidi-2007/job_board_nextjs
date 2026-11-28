# Project Structure

```text
jobboard/
├── docs/                      # Architecture & process docs
├── help-api/                  # Backend handoff (reference only)
├── public/
│   ├── images/
│   └── icons/
├── src/
│   ├── app/
│   │   ├── (public)/          # Marketing & public browsing
│   │   ├── (auth)/auth/       # Auth flows under /auth/*
│   │   ├── dashboard/         # Role dashboards
│   │   ├── forbidden/
│   │   ├── error.tsx
│   │   ├── global-error.tsx
│   │   ├── not-found.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/                # Design-system primitives (Phase 2+)
│   │   ├── shared/
│   │   ├── forms/
│   │   ├── tables/
│   │   ├── feedback/
│   │   ├── layouts/
│   │   └── providers/
│   ├── features/
│   │   ├── auth/
│   │   ├── profiles/
│   │   ├── companies/
│   │   ├── opportunities/
│   │   ├── resumes/
│   │   ├── applications/
│   │   ├── matching/
│   │   ├── notifications/
│   │   ├── organization/
│   │   └── administration/
│   ├── config/
│   ├── constants/
│   ├── hooks/
│   ├── lib/
│   ├── schemas/
│   ├── services/              # Cross-feature services only
│   ├── stores/
│   ├── types/
│   └── proxy.ts               # Next.js 16 Proxy (ex-middleware)
├── tests/
├── .env.example
└── package.json
```

## Rules

- Keep feature logic inside `features/<name>/`
- Avoid deep barrel `index.ts` re-exports
- Prefer co-located `services/`, `hooks/`, `types/`, `schemas/` per feature
- Shared presentational pieces go to `components/shared`
