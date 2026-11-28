# Coding Standards

- TypeScript `strict: true`; avoid `any`
- Prefer `unknown` + type guards for untrusted API payloads
- No magic strings for routes/roles — use `src/constants`
- Conventional Commits (`feat:`, `fix:`, `docs:`, ...)
- Prettier for formatting; ESLint (Next core-web-vitals + TS + Prettier)
- Persian UX copy for user-facing strings
- Do not commit secrets or `.env.local`
- Do not invent Backend fields; sync with OpenAPI

## Scripts

```bash
npm run typecheck
npm run lint
npm run format:check
npm run build
```
