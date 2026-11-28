# State Management

## Server state — TanStack Query

Use for API data, caching, pagination, mutations, and invalidation.

Defaults (Phase 1):

- `staleTime`: 60s
- `retry`: 1 for queries, 0 for mutations
- `refetchOnWindowFocus`: false

Private user data must be cleared on logout.

## Local component state — React

Dialog open state, temporary selections, uncontrolled UI chrome.

## Global UI state — Zustand

Only shared UI preferences (example: sidebar open). Never mirror API entities into Zustand while Query owns them.

## Forms — React Hook Form + Zod (Phase 4+)

Schemas live under `features/*/schemas` and `src/schemas`.
