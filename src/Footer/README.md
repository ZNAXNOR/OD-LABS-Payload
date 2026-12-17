# Footer

## Overview

Payload Global (`slug: 'footer'`) plus the React Server Component that renders the site footer with page navigation, contact socials, and scroll-to-top functionality.

## Interface

### `src/Footer/config.ts` — Payload Global Config

```ts
slug: 'footer'
// afterChange: [revalidateFooter]
```

### `src/Footer/Component.tsx` — `Footer` Server Component

```tsx
export async function Footer({
  pagesData,
  legalPagesData,
  contactSocials,
}: {
  pagesData?: PagesData[]
  legalPagesData?: LegalPagesData[]
  contactSocials?: ContactSocialsData | null
}): Promise<JSX.Element>
```

- If `contactSocials` prop is `undefined` (not `null`), fetches `getContactSocials()` internally.
- Renders `FooterNav` and `ScrollToTop`.
- Cache tag: `'global_footer'`.

### `src/Footer/Nav/index.tsx` — `FooterNav`

```tsx
const PAGES_PER_COLUMN = 4
```

- Receives `PagesData[]` as props.
- **Ignores the footer global's `navItems` field entirely** — navigation is derived from all pages, not from the CMS-configured footer nav.
- Splits pages into columns of 4.

> [!WARNING]
> `FooterNav` does not use the footer global's `navItems`. Any nav items configured in the Payload Admin footer are silently ignored. This is a known design divergence.

### `src/Footer/RowLabel.tsx` — `RowLabel`

> [!WARNING]
> `RowLabel` imports the `Header` type instead of the `Footer` type. This is a **bug** — it uses the wrong collection type for its TypeScript annotation. It still renders correctly at runtime because the shape is compatible, but the type is incorrect.

### `src/Footer/ScrollToTop.tsx` — `ScrollToTop`

`'use client'` button that calls `window.scrollTo({ top: 0, behavior: 'smooth' })`.

### `src/Footer/hooks/revalidateFooter.ts` — `revalidateFooter`

Calls `revalidateTag('global_footer')` after footer global changes.

## Invariants

- `getContactSocials()` is fetched internally only when prop is `undefined`; pass `null` explicitly to skip the fetch.
- `PAGES_PER_COLUMN = 4` controls footer column layout — changing it requires CSS review.
- Cache tag `'global_footer'` must match across `getCachedGlobal`, `revalidateFooter`, and any manual revalidation calls.

## Side Effects

- `revalidateFooter` calls `revalidateTag('global_footer')`.
- `ScrollToTop` calls `window.scrollTo`.

## Known Issues

- `RowLabel.tsx` uses `Header` type instead of `Footer` type.
- `FooterNav` ignores the footer global's `navItems` — footer navigation cannot be customised via CMS.

## Verification

```bash
pnpm exec tsc --noEmit
pnpm lint
```
