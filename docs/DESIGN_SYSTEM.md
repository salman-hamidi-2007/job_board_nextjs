# Design System — InternMatch (Shop Market reference)

Visual identity adapted from Shop Market landing tokens (`ashlin.ir/shopmarket-landing/landing.html`). Source code of Shop Market is **not** copied; HEX values below were extracted from that page’s `:root` / `.dark` CSS.

## Color tokens

| Role | Light | Dark |
|---|---|---|
| Primary | `#002874` | `#4C6FB6` |
| Primary deep / accent | `#4C6FB6` | `#3b82f6` |
| Theme wash | `#e8edf6` | `#1e293b` |
| Background | `#ffffff` | `#0a0a0a` |
| Surface alt | `#f8fafc` | `#111111` |
| Text | `#0f172a` | `#f1f5f9` |
| Text secondary | `#475569` | `#cbd5e1` |
| Muted text | `#94a3b8` | `#64748b` |
| Border | `#e2e8f0` | `#1e293b` |
| Success | `#22c55e` | `#22c55e` |

## Radius

- Base `--radius`: `0.625rem` (~10px) — buttons / controls
- Cards: `rounded-xl`–`rounded-2xl` (~16–20px)
- Pills / badges: `rounded-full`

## Shadows

- Card: `0 1px 3px rgba(0,40,116,0.04)`
- Card hover: `0 20px 50px rgba(0,40,116,0.08)`
- Dark equivalents use black / blue soft glows from reference

## Typography

- Font: Vazirmatn (project default; reference uses IRANSansX)
- Body line-height: ~1.7
- Headings: heavy weight (`font-bold` / `font-black` for heroes)
- CTA: `font-bold`

## Motion

- Theme / color transitions ~0.35s
- Button hover: subtle lift + shadow (restrained)
- Prefer CSS transitions over new animation libraries
