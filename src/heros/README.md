# heros

## Overview

Payload `hero` GroupField and four renderable hero components (`HighImpact`, `MediumImpact`, `LowImpact`, `Introduction`) plus a post-specific `PostHero`. All CMS heroes share `sectionNumber: '01'`.

## Interface

### `src/heros/config.ts` — `hero` GroupField

```ts
{
  name: 'hero',
  type: 'group',
  fields: [
    {
      name: 'type',
      type: 'select',
      options: ['none', 'highImpact', 'mediumImpact', 'lowImpact', 'introduction'],
      defaultValue: 'lowImpact',
    },
    // ...type-conditional fields
  ]
}
```

### `src/heros/RenderHero.tsx` — `RenderHero`

```tsx
export function RenderHero({ hero }: { hero: Hero }): JSX.Element
```

Wraps the resolved hero in `<section id="hero">`.

> [!WARNING]
> `HighImpactHero` renders its own `<section id="hero">` internally, creating a **duplicate `id="hero"`** on the page. This is a known bug that breaks accessibility and CSS selectors.

### `src/heros/HighImpact/`

- Sets `headerTheme` via `useHeaderTheme`.
- `useEffect(() => { setHeaderTheme('od-dark') })` — **no dependency array** → runs on every render.

> [!WARNING]
> Missing dependency array in `useEffect` causes `setHeaderTheme('od-dark')` to run on every render, potentially causing an infinite render loop if `setHeaderTheme` is not stable.

### `src/heros/Introduction/`

- `introductionFields` — `TextType` scroll-down affordance.
- Queries DOM on mount for section elements.
- Uses `handleSectionScroll` for the scroll-down CTA.

### `src/heros/LowImpact/`

- Simple title + description hero.
- **Does not render links** even if `hero.links` is populated.

### `src/heros/MediumImpact/`

Standard hero with optional media background and links.

### `src/heros/PostHero/`

- Sets `headerTheme` via `useHeaderTheme` (same `useEffect` no-deps bug as `HighImpactHero`).
- Renders author byline, publish date, and categories.

## Invariants

- All CMS hero components: `sectionNumber = '01'`.
- `RenderHero` wraps output in `<section id="hero">` — do not add a second `id="hero"` inside a hero component.
- `LowImpact` does not render `hero.links` — do not populate links on low-impact heroes and expect them to display.

## Known Issues

| Issue | Location |
|---|---|
| `useEffect` with no dependency array | `HighImpactHero`, `PostHero` |
| Duplicate `id="hero"` | `HighImpactHero` renders its own wrapper |

## Side Effects

- `HighImpactHero` and `PostHero` call `setHeaderTheme` on (every) render.
- `IntroductionHero` queries DOM on mount.

## Verification

```bash
pnpm exec tsc --noEmit
pnpm lint
pnpm test:e2e
```
