# OD LABS — Design System Specification

> **Status**: Authoritative Foundation Specification (Phase 3)  
> **Scope**: Visual language, semantic tokens, component rules, interaction states, and motion for OD LABS (`od-dark` dark-first, with `od-light`, `od-dark-contrast`, and `od-light-contrast` modes).  
> **Note**: This document defines the target design system. Production code in `src/` will be aligned to these tokens in a separate implementation phase.

---

## 1. Design Philosophy

OD LABS is an architectural, engineering-forward digital studio and software platform. Its interface is built on three core principles:

1. **Dark-First Clarity**: Deep Zinc surfaces (`#09090B` / `#18181B`) establish a calm, high-precision workspace by default, with `od-light`, `od-dark-contrast`, and `od-light-contrast` as first-class theme modes.
2. **Brand vs. Function Separation**: **OD Red (`#E94235`)** is reserved strictly for brand identity, editorial highlights, and intentional brand accents—never overloaded onto generic interactive controls, links, or scrollbars. Functional interactions use intuitive semantic hues (**Blue** for primary actions/info, **Green** for success, **Amber** for warnings, **Red** for errors/destructive actions).
3. **Structural Restraint**: Hierarchy relies on `1px` hairline Zinc borders, crisp `6px`/`8px` radii, generous whitespace, and a predictable `Geist Sans` + `Geist Mono` typographic scale rather than heavy drop shadows or decorative motion.

---

## 2. Colour Tokens (Primitives)

### Neutral Palette (Zinc)

| Token | Hex | Role |
| :--- | :--- | :--- |
| `zinc-50` | `#FAFAFA` | Light canvas / Dark primary text |
| `zinc-100` | `#F4F4F5` | Light inset surface / Subtle fill |
| `zinc-200` | `#E4E4E7` | Light subtle border |
| `zinc-300` | `#D4D4D8` | Light default border |
| `zinc-400` | `#A1A1AA` | Dark secondary text |
| `zinc-500` | `#71717A` | Muted text / Placeholder (light & dark) |
| `zinc-600` | `#52525B` | Light secondary text / Dark strong border |
| `zinc-700` | `#3F3F46` | Dark default border |
| `zinc-800` | `#27272A` | Dark raised surface / Subtle border |
| `zinc-900` | `#18181B` | Dark primary surface / Card |
| `zinc-950` | `#09090B` | Dark canvas / Inset surface |

### Brand & Semantic Primitives

| Family | Dark-Mode Value | Light-Mode Value | Purpose |
| :--- | :--- | :--- | :--- |
| **OD Red (Brand)** | `#E94235` | `#E94235` | Brand mark, intentional brand accents |
| **Blue (Primary / Info)** | `#3B82F6` (hover `#60A5FA`) | `#2563EB` (hover `#1D4ED8`) | Primary CTAs, links, active tabs, focus rings, info |
| **Green (Success)** | `#22C55E` | `#16A34A` | Completion, valid states, positive banners |
| **Amber (Warning)** | `#F59E0B` | `#D97706` | Caution, attention, non-blocking alerts |
| **Red (Danger / Error)** | `#EF4444` (hover `#F87171`) | `#DC2626` (hover `#B91C1C`) | Destructive actions, validation errors |

---

## 3. Semantic Colour Definitions

Components must **only** reference semantic tokens, never raw hex or primitive Zinc values.

| Semantic Token | Dark (`od-dark`, Default) | Light (`od-light`) | Usage |
| :--- | :--- | :--- | :--- |
| `color-brand` | `#E94235` | `#E94235` | Logo, brand badge, intentional editorial highlight |
| `color-brand-subtle` | `rgba(233, 66, 53, 0.16)` | `rgba(233, 66, 53, 0.10)` | Brand-tinted highlight surface |
| `color-primary` | `#3B82F6` | `#2563EB` | Primary CTA fill, active/selected indicator, links |
| `color-primary-hover` | `#60A5FA` | `#1D4ED8` | Primary CTA & link hover |
| `color-primary-foreground` | `#FFFFFF` | `#FFFFFF` | Text/icons on `color-primary` |
| `color-primary-subtle` | `rgba(59, 130, 246, 0.16)` | `rgba(37, 99, 235, 0.10)` | Selected item / active tab tint |
| `color-success` | `#22C55E` | `#16A34A` | Success icon, border, status dot |
| `color-success-surface` | `rgba(34, 197, 94, 0.14)` | `rgba(22, 163, 74, 0.10)` | Success alert/badge background |
| `color-warning` | `#F59E0B` | `#D97706` | Warning icon, border, status dot |
| `color-warning-surface` | `rgba(245, 158, 11, 0.14)` | `rgba(217, 119, 6, 0.10)` | Warning alert/badge background |
| `color-danger` | `#EF4444` | `#DC2626` | Error border, destructive button fill |
| `color-danger-hover` | `#F87171` | `#B91C1C` | Destructive button hover |
| `color-danger-surface` | `rgba(239, 68, 68, 0.14)` | `rgba(220, 38, 38, 0.10)` | Error alert/badge background |
| `color-info` | `#38BDF8` | `#0284C7` | Informational icon, border |
| `color-info-surface` | `rgba(56, 189, 248, 0.14)` | `rgba(2, 132, 199, 0.10)` | Info alert/badge background |
| `color-surface-inset` | `#09090B` | `#F4F4F5` | Page canvas, code blocks, recessed wells |
| `color-surface` | `#18181B` | `#FFFFFF` | Default card, header, rail, input surface |
| `color-surface-raised` | `#27272A` | `#FAFAFA` | Hover surface, popover, dropdown, tooltip |
| `color-surface-overlay` | `#18181B` | `#FFFFFF` | Modal dialogs, MegaMenu drawer |
| `color-text-primary` | `#FAFAFA` | `#09090B` | Headings, primary body copy, active labels |
| `color-text-secondary` | `#A1A1AA` | `#52525B` | Supporting copy, descriptions, nav links |
| `color-text-muted` | `#71717A` | `#71717A` | Placeholders, metadata, timestamps |
| `color-text-disabled` | `#52525B` | `#A1A1AA` | Disabled text/icons |
| `color-border-subtle` | `#27272A` | `#E4E4E7` | Dividers, low-emphasis card borders |
| `color-border` | `#3F3F46` | `#D4D4D8` | Default component, input, and rail borders |
| `color-border-strong` | `#52525B` | `#A1A1AA` | Hover border emphasis |
| `color-focus-ring` | `#60A5FA` | `#2563EB` | Keyboard `:focus-visible` ring |

---

## 4. Light & Dark Theme Specifications

| Mode | Trigger | Canvas (`color-surface-inset`) | Surface (`color-surface`) | Border (`color-border`) | Focus Ring |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`od-dark` (Default)** | `data-theme="od-dark"` | `#09090B` | `#18181B` | `#3F3F46` | `#60A5FA` (`2px`) |
| **`od-light`** | `data-theme="od-light"` | `#F4F4F5` | `#FFFFFF` | `#D4D4D8` | `#2563EB` (`2px`) |
| **`od-dark-contrast`** | `data-theme="od-dark-contrast"` | `#000000` | `#09090B` | `#FFFFFF` (`1px` explicit on all buttons) | `#93C5FD` (`2px`) |
| **`od-light-contrast`** | `data-theme="od-light-contrast"` | `#FFFFFF` | `#FFFFFF` | `#18181B` | `#1D4ED8` (`2px`) |

---

## 5. Typography Scale

- **Primary Sans**: `Geist Sans` (`--font-geist-sans`) — UI, headings, body copy.
- **Technical Mono**: `Geist Mono` (`--font-geist-mono`) — Overlines, badges, code, keyboard shortcuts, technical metadata.
- **No arbitrary pixel sizes** (e.g., eliminate `text-[10px]` in favour of `text-xs` / `12px`).

| Token | Font | Size | Line Height | Weight | Letter Spacing | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `text-display-lg` | Geist Sans | `56px` (`3.5rem`) | `62px` (`1.11`) | `500` Medium | `-0.025em` | Hero display headlines (desktop) |
| `text-display-sm` | Geist Sans | `40px` (`2.5rem`) | `46px` (`1.15`) | `500` Medium | `-0.02em` | Hero display headlines (mobile) |
| `text-h1` | Geist Sans | `32px` (`2rem`) | `40px` (`1.25`) | `600` SemiBold | `-0.02em` | Page titles |
| `text-h2` | Geist Sans | `24px` (`1.5rem`) | `32px` (`1.33`) | `600` SemiBold | `-0.015em` | Section headings, Card titles |
| `text-h3` | Geist Sans | `18px` (`1.125rem`) | `26px` (`1.44`) | `600` SemiBold | `-0.01em` | Subsection / Modal titles |
| `text-body-lg` | Geist Sans | `18px` (`1.125rem`) | `28px` (`1.56`) | `400` Regular | `0` | Editorial reading (`large` preset) |
| `text-body` | Geist Sans | `16px` (`1rem`) | `24px` (`1.5`) | `400` Regular | `0` | Default body copy (`standard` preset) |
| `text-body-sm` | Geist Sans | `14px` (`0.875rem`) | `20px` (`1.43`) | `400` / `500` | `0` | Compact UI, form inputs, descriptions |
| `text-caption` | Geist Sans | `12px` (`0.75rem`) | `16px` (`1.33`) | `500` Medium | `0.01em` | Helper text, form errors, footnotes |
| `text-mono-label` | Geist Mono | `12px` (`0.75rem`) | `16px` (`1.33`) | `600` SemiBold | `0.08em` | Uppercase overlines, badges, metadata |

---

## 6. Spacing Scale

Base unit: **`4px`** (`0.25rem`).

| Token | Value | Usage |
| :--- | :--- | :--- |
| `space-1` | `4px` | Icon-to-text micro gaps, inline badge padding |
| `space-2` | `8px` | Tight control groups, form label-to-input gap |
| `space-3` | `12px` | Input horizontal padding, compact list items |
| `space-4` | `16px` | Standard element gap, mobile page edge padding |
| `space-6` | `24px` | Card internal padding (`p-6`), modal padding |
| `space-8` | `32px` | Desktop container edge padding, card grid gaps |
| `space-12` | `48px` | Subsection vertical rhythm |
| `space-16` | `64px` | Major section vertical spacing |
| `space-24` | `96px` | Hero / full-bleed section breathing room |

---

## 7. Dimensions

| Element | Standard | Variants / Notes |
| :--- | :--- | :--- |
| **Button Heights** | `md: 40px` (`px-4`) | `sm: 32px` (`px-3`), `lg: 48px` (`px-6`), `icon: 40×40px`, `icon-sm: 32×32px` |
| **Input / Select Height** | `40px` (`h-10`, `px-3`) | `Textarea`: `min-h: 80px` (`p-3`) |
| **Checkbox / Radio** | `16×16px` (`size-4`) | Touch wrapper target minimum `40×40px` |
| **Switch** | `36×20px` track, `16×16px` thumb | `2px` inner padding |
| **Container Max Widths** | `1376px` (`86rem`) content | Outer 3-column shell: `1520px` (`95rem`) with `72px` Left/Right rails |
| **Modal Widths** | `sm: 448px`, `md: 640px`, `lg: 928px` (`58rem`) | Max height `88dvh`, `16px` viewport margin on mobile |
| **Editorial Reading Width** | `768px` (`48rem`) standard | `narrow: 640px` (`40rem`), `wide: 960px` (`60rem`) |

---

## 8. Border & Radius Tokens

| Token | Value | Usage |
| :--- | :--- | :--- |
| `border-width-default` | `1px` | All structural dividers, cards, inputs, rails, buttons |
| `border-width-focus` | `2px` | Keyboard focus ring (`outline-offset: 2px`) |
| `radius-none` | `0px` | Full-bleed structural layout rails, header/footer bars |
| `radius-sm` | `4px` | Checkboxes, small badges, tooltips, code chips |
| `radius-md` | `6px` | Buttons, inputs, selects, dropdown items, tabs *(Option A standard)* |
| `radius-lg` | `8px` | Cards, alerts/banners, modals, drawers, popovers |
| `radius-pill` | `9999px` | Switches, status pills, section scroll dots |

---

## 9. Surface Hierarchy

1. **Level 0 — Canvas (`color-surface-inset`)**: `#09090B` (dark) / `#F4F4F5` (light). Page background & recessed areas.
2. **Level 1 — Base Surface (`color-surface`)**: `#18181B` (dark) / `#FFFFFF` (light). Cards, inputs, header, siderails.
3. **Level 2 — Raised Surface (`color-surface-raised`)**: `#27272A` (dark) / `#FAFAFA` (light). Hover states, dropdowns, tooltips, popovers.
4. **Level 3 — Overlay (`color-surface-overlay`)**: `#18181B` (dark) / `#FFFFFF` (light) with `rgba(0, 0, 0, 0.65)` backdrop scrim (`backdrop-blur-sm`) and `1px` `color-border`.
5. **Elevation**: Prefer `1px` border contrast over heavy shadows; reserve `shadow-lg` (`0 10px 30px rgba(0,0,0,0.45)`) for floating popovers, dropdowns, and modals.

---

## 10. Interaction States

**Active** (transient press while mouse/key is held) is strictly distinct from **Selected** (persistent state of a tab, radio, checkbox, or preset).

| State | Visual Rule | Applies To |
| :--- | :--- | :--- |
| **Default** | Resting `color-surface` + `color-border` (or `color-primary` for primary CTA) | All interactive controls |
| **Hover** | Surface shifts +1 step (`color-surface-raised`), or `color-primary-hover` on primary CTA, border shifts to `color-border-strong` | Buttons, links, cards, tabs, menu items |
| **Active (Pressed)** | `transform: scale(0.98)` (buttons) or `-1` luminance step while pointer/Space/Enter is held | Buttons, toggles, clickable cards |
| **Focus** | `2px` solid `color-focus-ring`, `2px` offset (`:focus-visible` only) | All focusable controls |
| **Selected** | Persistent `color-primary` border + `color-primary-subtle` fill (or `color-primary` solid fill on checkbox/radio/switch) | Tabs, theme cards, checkboxes, radios, switches, nav items |
| **Disabled** | `opacity: 0.45`, `cursor: not-allowed`, pointer events suppressed | Buttons, inputs, selects, checkboxes, radios, switches |
| **Success / Error / Warning** | Semantic border (`color-success` / `color-danger` / `color-warning`) + tinted surface + helper message | Inputs, forms, alerts, badges |
| **Loading** | Inline spinner (`16px`), label preserved or `"Loading…"`, `aria-busy="true"`, interaction locked | Buttons, forms, async panels |

---

## 11. Component Conventions

- **Primitives (`01 — Primitives`)**: Built on Radix UI / shadcn patterns; every interactive primitive supports `sm` / `md` / `lg` sizing where applicable, explicit `disabled` and `focus-visible` states, and semantic token bindings.
- **Composed Components (`02 — Components`)**: Cards (`radius-lg`, `p-6`, `1px` `color-border-subtle`), Badges (`radius-sm`, `text-mono-label`), Alerts/Banners (`radius-lg`, semantic surface + border + icon), Dropdowns, Tabs (distinct `Selected` underline/pill), Tooltips (`radius-sm`, `color-surface-raised`).
- **Overlays (`03 — Overlays`)**: Modals (`Dialog`), Drawers (`MegaMenu`), Popovers — always include backdrop scrim, close button (`40×40px` hit area), and `Escape` dismissal.
- **Patterns (`04 — Patterns`)**: Persistent 3-column shell (`Header` + `LeftRail` + `RightRail`), Forms (vertical `space-2` label-input, `space-4` field gap, inline validation), Display Settings (`Appearance` + `Reading` tabs).

---

## 12. Motion Guidelines

- **Hover & Colour Transitions**: `150ms` `cubic-bezier(0.2, 0, 0, 1)` (`ease-out`).
- **Active Press**: `75ms` `ease-out`.
- **Dropdowns & Popovers**: `150ms` enter (`opacity` + `translateY(-4px)` → `0`), `100ms` exit.
- **Modals & Drawers**: `200ms` enter (`opacity` + `scale(0.98)` → `1`), `150ms` exit.
- **Loading Spinners**: `750ms` linear infinite rotation.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` reduces all durations to `0.01ms` and disables scroll-behavior animations.

---

## 13. Accessibility & Contrast Requirements

- **Minimum Contrast**: `>= 4.5:1` for normal text and UI labels; `>= 3:1` for large text (`>= 18px` bold or `>= 24px` regular), icons, and focus rings (WCAG 2.1 AA).
- **High-Contrast Modes**: `od-dark-contrast` and `od-light-contrast` target `>= 7:1` (AAA) with explicit `1px` borders on all buttons and icon-only controls.
- **Touch & Click Targets**: Minimum `40×40px` interactive hit area for icon buttons, rail triggers, and modal close buttons.
- **Keyboard Navigation**: Every interactive element must be reachable via `Tab`, show a visible `:focus-visible` ring, and support `Arrow` keys inside tabs/menus/radios.

---

## Unresolved Design Decisions (For Implementation Phase)

1. **Legacy `Button` Override**: `src/components/ui/button.tsx` currently forces `h-auto rounded-none px-8 py-4` on all non-icon buttons. When aligning production code to this spec, decide whether hero-level editorial CTAs should become a dedicated `variant="editorial"` or adopt `radius-md` (`6px`) globally.
2. **Legacy Zinc Compatibility Layer**: `globals.css` lines 759–823 remap `.text-zinc-*` / `.bg-zinc-*` classes in light mode; once components migrate to semantic tokens, this compatibility block can be retired.
