# Teyvat Chronicle — Design System

> Genshin Impact lore timeline. Editorial-magazine direction with Lexend typography.
> Single-page scroll, responsive.

---

## Brand & direction

- **Published under:** Loremaster Archives (in-universe fan archive)
- **Design direction:** Editorial magazine (Monocle / FT)
- **Tone:** Reverent, archival, majalah — authoritative but not academic. Like a museum catalog for a fictional world.

---

## Color palette

| Token | Value | Usage |
|---|---|---|
| `--bg` | `oklch(98% 0.004 95)` | Page background — warm off-white |
| `--surface` | `oklch(100% 0.002 95)` | Card / epilogue highlight |
| `--fg` | `oklch(20% 0.018 70)` | Body text — warm charcoal |
| `--muted` | `oklch(48% 0.012 70)` | Secondary text, metadata |
| `--border` | `oklch(90% 0.006 95)` | Hairline separators |
| `--accent` | `oklch(52% 0.10 28)` | Crimson — kicker, timeline dots, pullquote border |

**Accent discipline:** max 2 visible uses per screen. Currently used for: kicker text + timeline bullet + pullquote left-border.
No indigo (#6366f1) or purple → blue trust gradient anywhere.

---

## Typography

### Font stack

| Role | Font | Google Fonts weight loaded |
|---|---|---|
| Display (h1–h3) | **Lexend** | 300, 400, 510, 600, 700 |
| Body (p, li, .tl-date, footer) | **Lexend Deca** | 300, 400, 510, 600 |

Both served via Google Fonts with `display=swap` + `preconnect` hints.

### Type scale

| Element | Size (clamp) | Weight | Letter-spacing | Line-height |
|---|---|---|---|---|
| h1 | `clamp(2.5rem, 5.5vw, 4.5rem)` | 600 | `-0.02em` | 1.05 |
| h2 | `clamp(1.75rem, 3.5vw, 3rem)` | 510 | `-0.015em` | 1.15 |
| h3 | `clamp(1.25rem, 2vw, 1.75rem)` | 510 | `-0.01em` | 1.15 |
| Body | `clamp(0.9375rem, 1.1vw, 1.0625rem)` | 400 | `0` | 1.6 |
| TL body | `clamp(0.875rem, 1vw, 0.9375rem)` | 400 | `0` | 1.55 |
| .kicker | `clamp(0.75rem, 0.8vw, 0.8125rem)` | 510 | `0.08em` | - |
| .tl-date | `clamp(0.6875rem, 0.7vw, 0.75rem)` | 510 | `0.08em` | - |
| Tag small | `0.6875rem` | 510 | `0.06em` | - |

### Letterspacing rules enforced
- ALL CAPS: always ≥ `0.06em` (kicker, tl-date, tags)
- Display text ≥ 32px: always negative `-0.01em` to `-0.02em`
- Body: `0` (default)

---

## Layout

- **Container max:** 1280px, centered with 24px/20px padding
- **Timeline:** 40px left gutter, 1px hairline, 9–13px circular bullets
- **Sections bordered** with 1px `var(--border)` bottom — no shadows, no rounded corners
- **Hero:** min 100vh (80vh mobile), centered flex column, gradient overlay barely visible

---

## Component anatomy

### Hero
- Kicker label → h1 → subtitle (serif/display) → byline
- Scroll-down indicator: animated bar + label

### Section header
- `.kicker` era label + h2 with accent underline (48px × 2px)

### Timeline entry
- `.tl-date` (uppercase accent) → h3 → p body with `<strong>` for key entities
- `.tl-pullquote` — block serif quote with left accent border, optional `.attr` attribution
- `.tl-metadata` — row of `.tag` pills (uppercase, border-only, no bg)
- `.is-major` — filled accent bullet for pivotal events

### Nav dots
- Fixed-position RHS, 6px dots, accent on active section via IntersectionObserver

---

## Responsive breakpoints

| Breakpoint | Container padding | Timeline gutter | Bullet size |
|---|---|---|---|
| >768px | 24px | 40px / 15px line | 9–13px |
| 480–768px | 20px | 28px / 11px line | 7–11px |
| <480px | 20px | 20px / 7px line | 6–9px |

No horizontal scroll at any viewport.

---

## Anti-AI-slop checklist

- No indigo / violet / purple accent — crimson OKLch
- No purple→blue gradient hero
- No emoji as feature icons (zero emoji in entire page)
- No rounded cards with left colored border accent
- No invented metrics or stats
- No lorem ipsum or filler copy — every word is real Genshin lore
- No hero images / unsplash / placehold
- No serif on body / sans on display swap violation — Lexend = display, Lexend Deca = body

---

## File structure

```
teyvat-chronicle.html   ← main page (self-contained, CSS + JS inlined)
DESIGN.md               ← this file
```

---

## Future considerations (ponytail)

- **Dark mode:** add `@media (prefers-color-scheme: dark)` overrides for all OKLch tokens
- **Search / filter:** timeline entries have `.tl-metadata .tag` — could be queried via JS filter
- **Collapsible entries:** long entries could get an expand/collapse when mobile
- **Locale toggle:** full ID translation swap; add when ID/EN audience split justifies
