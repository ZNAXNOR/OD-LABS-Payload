---
name: OD LABS
colors:
  surface: '#ffffff'
  surface-dim: '#f1f1f1'
  surface-bright: '#ffffff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fafafa'
  surface-container: '#f1f1f1'
  surface-container-high: '#e5e5e5'
  surface-container-highest: '#d1d1d1'
  on-surface: '#0a0a0a'
  on-surface-variant: '#555555'
  inverse-surface: '#0a0a0a'
  inverse-on-surface: '#fafafa'
  outline: '#737373'
  outline-variant: '#d1d1d1'
  surface-tint: '#e94235'
  primary: '#d6382d'
  on-primary: '#ffffff'
  primary-container: '#e94235'
  on-primary-container: '#ffffff'
  inverse-primary: '#ff756a'
  secondary: '#f1f1f1'
  on-secondary: '#171717'
  secondary-container: '#f1f1f1'
  on-secondary-container: '#171717'
  tertiary: '#171717'
  on-tertiary: '#fafafa'
  tertiary-container: '#262626'
  on-tertiary-container: '#fafafa'
  error: '#d93829'
  on-error: '#ffffff'
  error-container: '#fce8e6'
  on-error-container: '#a51d16'
  background: '#fafafa'
  on-background: '#0a0a0a'
  surface-variant: '#f1f1f1'
typography:
  display-lg:
    fontFamily: Geist Sans
    fontSize: 56px
    fontWeight: '400'
    lineHeight: 62px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  body-base:
    fontFamily: Geist Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: '0'
  body-bold:
    fontFamily: Geist Sans
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: '0'
  label-caps:
    fontFamily: Geist Mono
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
spacing:
  unit: 4px
rounded:
  DEFAULT: 0px
  card: 8px
---

# Design System: OD LABS

## 1. Visual Theme & Atmosphere

OD LABS (`od-labs-staging`) presents a crisp, architectural, and engineering-forward aesthetic. Built on an achromatic neutral canvas (`#fafafa` light / `#0a0a0a` dark) with zero chroma in its grays, the interface feels clinical, deliberate, and high-precision. Rather than relying on heavy drop shadows or decorative gradients, hierarchy is established through hairline `1px` borders, disciplined structural grids, and generous breathing room.

The signature **Signal Vermilion** (`#E94235`) brand accent cuts sharply through the monochrome foundation—anchoring primary calls to action, interactive hover states, and editorial highlights. Paired with **Geist Sans** for clean geometric readability and **Geist Mono** for uppercase technical labels and action buttons, the system balances modern editorial clarity with software-engineering rigor.

## 2. Color Palette & Roles

### Primary Foundation
- **Canvas Off-White (`#fafafa` / `oklch(98.5% 0 0deg)`)**: Primary light-mode page background (`--background`).
- **Pure Paper (`#ffffff` / `oklch(100% 0 0deg)`)**: Elevated card and popover surfaces (`--card`, `--popover`, `--surface`).
- **Neutral Mist (`#f1f1f1` / `oklch(96% 0 0deg)`)**: Subtle secondary surfaces, muted containers, and sidebar backgrounds (`--secondary`, `--muted`, `--sidebar`).
- **Obsidian Ink (`#0a0a0a` / `oklch(14.5% 0 0deg)`)**: Dark-mode canvas (`[data-theme='od-dark'] --background`) and primary light-mode text (`--foreground`).
- **Elevated Charcoal (`#101010` / `oklch(17% 0 0deg)`)**: Dark-mode card surface (`--card`).
- **Hairline Ash (`#d1d1d1` light / `#262626` dark)**: Structural `1px` borders and input outlines (`--border`, `--input`).

### Accent & Interactive
- **Signal Vermilion (`#E94235`)**: Core OD LABS brand accent (`--brand`, `colors.odl`).
- **Crimson Action (`#D6382D`)**: Primary CTA button fill (`--button-primary`) with **Pure White (`#FFFFFF`)** label text.
- **Deep Vermilion Hover (`#C93228`)**: Light-mode hover state for primary buttons, brand accents, and inline links (`--button-primary-hover`, `--link`).
- **Coral Signal (`#FF756A`)**: Dark-mode interactive link and brand hover state (`--link`, `--brand-hover`), shifting to `#FF9B93` on hover.

### Typography & Text Hierarchy
- **Primary Ink (`#0a0a0a` light / `#fafafa` dark)**: Headings, body copy, and primary UI labels (`--text-primary`).
- **Muted Slate (`#555555` light / `#a1a1a1` dark)**: Captions, descriptions, metadata, and secondary labels (`--muted-foreground`, `--text-secondary`).
- **High-Contrast Mode (`od-light-contrast` / `od-dark-contrast`)**: Pure `#000000` / `#FFFFFF` polarity with `#333333` / `#FFFFFF` borders and `#A51D16` / `#FFB4AA` interactive rings.

### Functional States
- **Success**: Cool Teal (`oklch(78% 0.08 200deg)` light / `oklch(70% 0.12 190deg)` dark) with tinted surface (`18%`–`28%` mix).
- **Warning**: Warm Amber (`oklch(89% 0.1 75deg)` light / `oklch(78% 0.12 80deg)` dark).
- **Error / Destructive**: Alert Red (`oklch(57.7% 0.245 27.325deg)` / `#d93829` light; `#FFB4AA` high-contrast).
- **Info**: Deep Slate Blue (`oklch(39.8% 0.07 227.392deg)` light / `oklch(76.9% 0.188 70.08deg)` dark).

## 3. Typography Rules

### Hierarchy & Weights
- **Display & Headings (`Geist Sans`)**: Clean geometric sans-serif (`--font-geist-sans`).
  - `H1`: `2.5rem` (`40px`) on mobile, scaling to `3.5rem` (`56px`) on `md+`, `font-weight: 400` (`normal`), tight bottom margin (`0.25em`).
  - `H2`: `1.25rem` (`20px`) on mobile, `1.5rem` (`24px`) on `md+`, `font-weight: 600` (`semibold`).
  - `CardTitle`: `1.5rem` (`24px`), `font-weight: 600`, `leading-none`, `tracking-tight`.
- **Body (`Geist Sans`)**: `1rem` (`16px`), `font-weight: 400`, relaxed `1.5` line-height.
- **Technical Labels & Buttons (`Geist Mono`)**: Monospace (`--font-geist-mono`) at `0.75rem` (`12px`), `font-weight: 600`, `uppercase`, `tracking-wider` (`0.05em`).

### Spacing Principles
- Typography pairs a `4px` base unit with generous vertical rhythm.
- Uppercase monospace labels use wider tracking (`tracking-wider`) for scannability, while display headings use neutral-to-tight tracking (`tracking-tight`).

## 4. Component Stylings

### Buttons
- **Shape**: Sharp architectural `0px` corners (`rounded-none`) with generous `px-8 py-4` (`32px × 16px`) padding on standard buttons. Icon buttons use `h-10 w-10` (`icon`) or `h-8 w-8` (`icon-sm`).
- **Primary (`fill`)**: Solid Crimson Action (`#D6382D`) background, `#FFFFFF` monospace uppercase text, transitioning to `#C93228` on hover.
- **Outline (`outline`)**: Transparent background, `1px` `--border-default` hairline border, monospace uppercase text; hovers to `--brand-hover` border and subtle `--brand-subtle` (`12%`–`20%` vermilion tint) background.
- **Focus**: `2px` `--ring` focus-visible outline with `2px` offset.

### Cards & Containers
- **Shape & Elevation**: `8px` corner radius (`rounded-lg`), `1px` hairline border (`border`), and minimal `shadow-sm` elevation on `--card` surface (`#ffffff` light / `#101010` dark).
- **Internal Spacing**: `24px` (`p-6`) header, content, and footer padding with `6px` (`gap-1.5`) header stack spacing.

### Navigation
- **Top Header**: Full-width absolute/sticky bar (`bg-surface/80 backdrop-blur-md`) with a `1px` bottom border (`border-border-default`), `px-6 py-5` padding, `18px`-tall brand `Logo` on the left, desktop `HeaderNav` (`lg+`), and `AppearanceControls` + mobile `MenuIcon` drawer trigger (`group-hover:text-odl`).
- **Left Rail & Footer**: Persistent layout shell managed by `LayoutClient` with theme-aware surfaces and `--sidebar` tokens.

### Inputs & Forms
- Sharp or subtle `0.625rem` (`10px`) radius tokens (`--radius`), `1px` `--input` hairline borders, and `--ring` focus rings.

## 5. Layout Principles

### Grid & Structure
- **Responsive Breakpoints**:
  - `sm`: `40rem` (`640px`)
  - `md`: `48rem` (`768px`)
  - `lg`: `64rem` (`1024px`)
  - `xl`: `80rem` (`1280px`)
  - `2xl`: `86rem` (`1376px`)
- **Container**: Centered `.container` with `1rem` (`16px`) mobile horizontal padding and `2rem` (`32px`) padding at `md+`, capped at each breakpoint's max-width.
- **Grid Columns**: 12-column responsive layout (`lg:col-span-4`, `lg:col-span-6`, `lg:col-span-8`, `lg:col-span-12`).

### Whitespace Strategy
- Generous section separation and `24px`–`32px` container padding maintain a calm, uncluttered editorial cadence.

## 6. Design System Notes for Stitch Generation

### Language to Use
- Describe layouts as **"architectural monochrome editorial with sharp 0px-radius vermilion CTAs, hairline 1px borders, Geist Sans headings, and uppercase Geist Mono technical labels."**
- Avoid drop-shadow-heavy or overly rounded bubbly styles; emphasize crisp grid alignment, high contrast, and flat/frosted surfaces.

### Color References
- **Canvas**: `#fafafa` (light) / `#0a0a0a` (dark)
- **Card Surface**: `#ffffff` (light) / `#101010` (dark)
- **Primary Brand & CTA**: Signal Vermilion `#E94235` / Crimson Action `#D6382D`
- **Hairline Border**: `#d1d1d1` (light) / `#262626` (dark)
- **Primary Text**: `#0a0a0a` (light) / `#fafafa` (dark)
- **Muted Text**: `#555555` (light) / `#a1a1a1` (dark)

### Component Prompts
- **Hero / CTA**: *"Full-bleed off-white `#fafafa` hero with large Geist Sans regular headline, muted `#555555` subcopy, and a sharp 0px-radius `#D6382D` button with uppercase Geist Mono white text."*
- **Header**: *"Translucent `#ffffff`/80% backdrop-blurred top bar with 1px `#d1d1d1` bottom border, crisp OD LABS wordmark on the left, and minimal navigation links on the right."*

### Incremental Iteration
- Keep the achromatic neutral palette intact when generating new screens; reserve `#E94235` / `#D6382D` strictly for primary actions, active states, and key brand accents.
