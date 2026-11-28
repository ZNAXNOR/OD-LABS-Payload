# Rail

## Overview

Left and right sidebar rail components. `LeftRail` shows a scroll-triggered logo and appearance controls. `RightRail` provides a section-dot navigation system for long-form content.

> [!NOTE]
> There is no root `index.ts` in this directory. Import directly from `Left/` or `Right/`.

## Interface

### `src/Rail/Left/` — `LeftRail`

```tsx
// Server or Client import:
import { LeftRail } from '@/Rail/Left'
```

- `useShowLogo`: shows `SquareLogo` when `scrollY > 68`.
- Renders `AppearanceControls` (reading size/width toggles).

### `src/Rail/Right/` — `RightRail`

```tsx
import { RightRail } from '@/Rail/Right'
```

- Renders up to `MAX_VISIBLE_SECTIONS = 5` section dots.
- `onMenuOpen` callback — integrates with `MegaMenuProvider`.
- Consumes `useActiveSection`.

> [!WARNING]
> Files in `src/Rail/Right/` are missing `'use client'` directives. These files use React hooks and browser APIs but are not marked as Client Components. This will cause a server-side rendering error if Next.js attempts to render them as Server Components.

### `src/Rail/Right/activeSection.tsx`

```ts
const ACTIVE_OFFSET = 80  // px from viewport top
export function useActiveSection(sections: PagesData['sections']): string | null
```

- Uses `IntersectionObserver` with `rootMargin`.
- Sections **must be ordered top-to-bottom in the DOM** — the hook picks the first visible section in DOM order.

### `src/Rail/Right/sectionScroll.tsx`

```ts
export function handleSectionScroll(...)
```

- Respects `prefers-reduced-motion`.
- Uses `window.scrollTo` + `history.pushState` to update the URL hash without a navigation.

### `src/Rail/Right/visibleSections.tsx`

```ts
export function getVisibleSections(...)
```

Pure function — windowed slice of sections centred on the active section.

## Invariants

- **DOM order**: `useActiveSection` relies on sections appearing top-to-bottom in DOM order. Reordering sections in CSS without reordering in DOM will break active tracking.
- **`ACTIVE_OFFSET = 80`**: Hardcoded viewport offset for the sticky header height. If the header height changes, update this constant.
- **`MAX_VISIBLE_SECTIONS = 5`**: Maximum dots shown; pure UI constant.
- **Missing `'use client'`**: `Right/` files must have `'use client'` added before they can safely use hooks.

## Side Effects

- `useActiveSection` attaches an `IntersectionObserver`.
- `handleSectionScroll` calls `window.scrollTo` and `history.pushState`.
- `useShowLogo` attaches a `scroll` event listener.

## Known Issues

- `src/Rail/Right/` files missing `'use client'` directive.
