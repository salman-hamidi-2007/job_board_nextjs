# Component Guidelines

1. Prefer Server Components.
2. Add `"use client"` only for hooks, events, browser APIs, interactive widgets.
3. Keep components small and single-purpose.
4. No business/API logic inside presentational JSX.
5. Shared primitives go in `components/ui` (shadcn/Radix).
6. Feature-specific UI stays under `features/<name>/components`.
7. Accessible by default: labels, focus, keyboard, semantic HTML.
8. Support light/dark via tokens, not hard-coded colors.
9. Avoid premature `useMemo` / `useCallback` (React Compiler is enabled).
10. Empty / loading / error states are first-class (`components/feedback`).
11. Prefer composition with `Button asChild` + Next `Link` for navigation CTAs.
12. Use `text-muted-foreground` for secondary copy (not `text-muted`).
