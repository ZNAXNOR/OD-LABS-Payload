# MegaMenu

## Overview

Full-screen Radix UI `Dialog`-based mega-menu. Builds a registry of all site pages and posts, resolves the current page context, and renders category-based navigation.

## Interface

### `src/MegaMenu/registry.ts` — `buildMegaMenuCategories`

```ts
export function buildMegaMenuCategories(
  pages: Page[],
  posts: Post[],
  legalPages: LegalPage[]
): MegaMenuCategory[]
```

Produces the category structure consumed by the menu renderer.

### `src/MegaMenu/utils/resolveCurrentPage.ts` — `resolveCurrentPage`

Determines the current page context using this precedence:

1. `runtimeError` on context (overrides all)
2. Explicit error paths (`/404`, `/500`, `/503`)
3. Matching `pages` slug
4. Matching `legalPages` slug
5. `/posts` index route
6. `/posts/*` individual post
7. `SYSTEM_ROUTES` lookup
8. Fallback: `404` context

### `src/MegaMenu/hooks/useCurrentPost.ts`

```ts
export function useCurrentPost(slug: string | null): Post | null
```

- Fetches `/api/posts?where[slug][equals]=${slug}` for post slugs not in the registry.
- Uses `AbortController` to cancel in-flight requests on slug change.

### `src/MegaMenu/NotFoundContextBridge.tsx`

Sets `runtimeError: '404'` on the mega-menu context when mounted. Clears the code on unmount. Used in the `notFound()` page boundary.

### Client Fetches

| Endpoint | Trigger |
|---|---|
| `/api/posts` | `useCurrentPost` for unlisted slugs |
| `/api/globals/contact-socials` | Contact socials display in menu |

### Timers

| Timer | Duration | Purpose |
|---|---|---|
| `useZonedClock` | 1 000 ms | Live IST clock in menu header |
| Hover-clear debounce | 250 ms | Clears `activeCategory` on hover-out |

## Invariants

- **Close resets `activeCategory` to `'pages'`** — do not change default without updating the initial state.
- `NotFoundContextBridge` clears on unmount — always render it inside a component that unmounts when the error route exits.
- `useCurrentPost` AbortController cancels requests on slug change — do not remove it.

## Dead Code

> [!WARNING]
> `src/MegaMenu/Sections/contextPreview.tsx` is dead/unimported code. (The renderers `PageContext`, `PostContext`, `LegalContext`, `StandaloneContext`, and `PostsIndexContext` are actively imported by `src/MegaMenu/Sections/currentPage.tsx`.)

## Side Effects

- `useCurrentPost` makes client-side fetch to `/api/posts`.
- Fetches `/api/globals/contact-socials` on mount.
- `useZonedClock` maintains a 1 000 ms `setInterval`.
- Hover-clear uses a 250 ms `setTimeout`.
