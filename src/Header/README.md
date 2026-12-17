# Header

## Overview

Payload Global (`slug: 'header'`) plus the React Server Component tree that renders the site header. Integrates with the theme, mega-menu, and navigation systems.

## Interface

### `src/Header/config.ts` — Payload Global Config

```ts
slug: 'header'
// navItems: array, maxRows: 6, appearances: false
// RowLabel: '@/Header/RowLabel#RowLabel'
// afterChange: [revalidateHeader]
```

### `src/Header/Component.tsx` — `Header()` Server Component

```tsx
export async function Header(): Promise<JSX.Element>
```

- Calls `getCachedGlobal('header', 1)` → cache tag `'global_header'`.
- Renders `<header class="site-header" data-theme={headerTheme}>`.
- `HeaderClient` takes over interactivity.

### `src/Header/Component.client.tsx` — `HeaderClient`

`'use client'` component:
- Consumes `useHeaderTheme()` and `useMegaMenu()`.
- Subscribes to `usePathname()` and **resets `headerTheme` to `null`** on every route change.
- Applies `data-theme={headerTheme}` to the header element.

### `src/Header/Nav/index.tsx` — `HeaderNav`

- Renders CMS `navItems` as `CMSLink` elements.
- Includes a `/search` link.
- Mounts `useZonedClock(1000)` → displays live IST clock, updates every 1 000 ms.

### `src/Header/RowLabel.tsx` — `RowLabel`

Custom Payload Admin row label for the `navItems` array field.

### `src/Header/hooks/revalidateHeader.ts` — `revalidateHeader`

```ts
afterChange hook
```

- Calls `revalidateTag('global_header')`.
- Checks `context.disableRevalidate` before revalidating — set this to `true` for out-of-band mutations that handle their own cache invalidation.

## Invariants

- Cache tag `'global_header'` must match the tag used in `getCachedGlobal('header', ...)` and `revalidateTag(...)`.
- `HeaderClient` resets `headerTheme` to `null` on `pathname` change — hero components that set a `headerTheme` must do so on mount/effect, not globally.
- `useZonedClock` creates a 1 000 ms `setInterval`; ensure cleanup on unmount.
- `maxRows: 6` — do not increase without testing the header layout at 6 nav items.

## Side Effects

- `revalidateHeader` calls Next.js `revalidateTag` → triggers ISR revalidation for all pages consuming `'global_header'`.
- `useZonedClock` maintains a live timer.
