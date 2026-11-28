# hooks

## Overview
Shared Payload CMS collection lifecycle hooks (defaulting `publishedAt` and invalidating redirect cache tags) alongside a client-side React clock hook pinned to `Asia/Kolkata`.

## Interface
- `[src/hooks/populatePublishedAt.ts:populatePublishedAt]` — `CollectionBeforeChangeHook` setting `publishedAt: new Date()` on `create` or `update` when `req.data` is present and `!req.data.publishedAt`.
- `[src/hooks/revalidateRedirects.ts:revalidateRedirects]` — `CollectionAfterChangeHook` attached to `redirects` in `src/plugins/index.ts` that calls `revalidateTag('redirects', 'max')`.
- `[src/hooks/useZonedClock.ts:SITE_TIME_ZONE]` — `'Asia/Kolkata'`.
- `[src/hooks/useZonedClock.ts:SITE_TIME_LOCALE]` — `'en-IN'`.
- `[src/hooks/useZonedClock.ts:formatZonedTime]` — Formats a `Date` in `Asia/Kolkata` (`en-IN` default, `hour12: true`).
- `[src/hooks/useZonedClock.ts:formatZonedDate]` — Formats a `Date` in `Asia/Kolkata` (`en-IN` default, full weekday/month/day/year).
- `[src/hooks/useZonedClock.ts:useZonedClock]` — `'use client'` React hook (`{ enabled = true, intervalMs = 1000 }`) returning `{ now, time, date }`.

## Invariants
- Runtime environment split: `[src/hooks/useZonedClock.ts:useZonedClock]` is a `'use client'` browser-only hook (`window.setInterval`) and must not be imported into Payload server configs, whereas `[src/hooks/revalidateRedirects.ts:revalidateRedirects]` imports `next/cache` and is server-only.
- Hydration safety: `[src/hooks/useZonedClock.ts:useZonedClock]` initializes `now` to `null` until client `useEffect` runs so SSR and initial hydration never mismatch.
- Redirect cache contract: redirect lookup caches must use tag `'redirects'`; note `[src/hooks/revalidateRedirects.ts:revalidateRedirects]` does not check `context.disableRevalidate`, so mutations outside Next.js still invoke `revalidateTag`.
- `[src/hooks/populatePublishedAt.ts:populatePublishedAt]` inspects `req.data` (not `data`) before assigning `publishedAt`.

## Side Effects
- Mutates outgoing document `data.publishedAt` before database write in `[src/hooks/populatePublishedAt.ts:populatePublishedAt]`.
- Emits `payload.logger.info('Revalidating redirects')` and calls `revalidateTag('redirects', 'max')` in `[src/hooks/revalidateRedirects.ts:revalidateRedirects]`.
- Registers and clears a `window.setInterval` timer in `[src/hooks/useZonedClock.ts:useZonedClock]`.

## Verification
- Run: `pnpm exec tsc --noEmit`
- Run: `pnpm lint`
- Run: `pnpm test:int` (requires `.env` and PostgreSQL database connectivity per `vitest.config.mts` and `vitest.setup.ts`)
