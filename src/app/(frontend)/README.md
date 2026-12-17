# app/(frontend)

## Overview

Next.js App Router frontend route group. Owns the public-facing website including the root layout, all page routes, blog/post routes, search, sitemaps, and several API route handlers.

## Interface

### Root Layout — `layout.tsx`

- Uses `Promise.allSettled` to fetch header nav data (never blocks render on failure).
- Renders `LayoutClient` as a sibling to `{children}`.

### `LayoutClient` — `LayoutClient.tsx`

- `'use client'` component.
- 3-column CSS grid layout: `LeftRail | main | RightRail`.
- Dynamically imports `MegaMenu` with `ssr: false`.
- Mounts `MegaMenuProvider` around the main content area.

### Page Routes

| Route | Strategy | Notes |
|---|---|---|
| `[slug]/page.tsx` | ISR `revalidate=3600` | Falls through: pages → homeStatic → legal-pages → `PayloadRedirects` → `notFound()` |
| `posts/page.tsx` | ISR | Posts index |
| `posts/[slug]/page.tsx` | ISR | Single post |
| `posts/page/[pageNumber]/page.tsx` | ISR | Paginated posts; **fetches limit:12 but `generateStaticParams` divides by 10** ⚠️ |
| `search/page.tsx` | Dynamic SSR | No caching — must stay dynamic |
| `sitemap/page.tsx` | `force-static`, `revalidate=3600` | HTML sitemap |

### Sitemaps — `(sitemaps)/`

XML sitemaps served as `application/xml`. Force-static with `revalidate=3600`.

### API Route Handlers

| Route | Auth | Description |
|---|---|---|
| `api/health/route.ts` | None | Liveness check — **does NOT init Payload** |
| `api/service-status/route.ts` | None | Proxies `getUptimeKumaStatus()` |
| `next/preview/route.ts` | `PREVIEW_SECRET` check + `payload.auth` | Enables draft preview mode |
| `next/seed/route.ts` | Payload auth | Calls `seed()`, `maxDuration=60` |
| `next/[...slug]/route.ts` | Varies | Catch-all for Payload Next.js handlers |

### Legacy / Dead Routes

| Route | Status |
|---|---|
| `api/comments/report/` | Empty directory — no route handler |
| `api/comments/upvote/` | Empty directory — no route handler |
| `sentry-example-page/` | Diagnostic page with no dev-only guard — **visible in production** |

### Draft Isolation

- Cached fetches: `overrideAccess: false` (enforces published-only for public).
- Preview/draft fetches: `overrideAccess: true` (intentional — allows editors to view drafts).

## Invariants

- `api/health` must never import `payload` or `getPayload` — keep it a plain `Response.json` to stay fast.
- `generateStaticParams` for `posts/page/[pageNumber]` divides total by 10 while fetch uses `limit: 12` — these must be kept in sync to avoid a pagination off-by-one.
- Preview route requires both `PREVIEW_SECRET` header check **and** `payload.auth` — removing either weakens draft security.

## Side Effects

- Registers ISR cache entries via `unstable_cache` and `revalidate`.
- `next/seed` route **destructively wipes** all content collections.
- `sentry-example-page` triggers a Sentry error on every load.

## Verification

```bash
pnpm exec tsc --noEmit
pnpm lint
pnpm build
pnpm test:e2e
```
