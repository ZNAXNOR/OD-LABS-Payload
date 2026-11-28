# utilities

## Overview

Shared utilities spanning cache-tag constants, metadata generators, URL helpers, cached data fetchers, and client-side hooks.

## Interface

### Cache & Data Fetching (Server)

| Export | File | Description |
|---|---|---|
| `CACHE_TAGS` | `cacheTags.ts` | Canonical tag constants (`pages`, `posts`, `legal-pages`, `redirects`, `global_*`, etc.) |
| `getCachedDocument(collection, slug)` | `getDocument.ts` | `unstable_cache` wrapper tagged `` `${collection}_${slug}` `` |
| `getCachedGlobal(slug, depth?)` | `getGlobals.ts` | `unstable_cache` wrapper tagged `` `global_${slug}` `` |
| `getCachedRedirects()` | `getRedirects.ts` | `unstable_cache` wrapper tagged `'redirects'` |
| `getMeUser()` | `getMeUser.ts` | Server-side current user lookup via `/api/users/me` |
| `getContactSocials()` | `getContactSocials.ts` | Fetches `contact-socials` global; returns `null` on error |
| `getPopulatedMedia(id)` | `getPopulatedMedia.ts` | Resolves a media reference to its full document |

### Environment & URL

| Export | File | Description |
|---|---|---|
| `getServerSideURL()` / `getClientSideURL()` | `getURL.ts` | Server/client canonical URL resolution |
| `canUseDOM` | `canUseDOM.ts` | `typeof window !== 'undefined'` |
| `generatePreviewPath(args)` | `generatePreviewPath.ts` | Returns `null` if `slug` is nullish |
| `getMediaUrl(resource)` | `getMediaUrl.ts` | Preserves relative paths; prefixes server URL when needed |
| `getGitHubIssueUrl(opts)` | `getGitHubIssueUrl.ts` | Builds GitHub issue URL (`MAX_SAFE_URL = 1600` chars) |

### Formatting, Metadata & UI

| Export | File | Description |
|---|---|---|
| `cn(...inputs)` | `ui.ts` | `clsx` + `tailwind-merge` class combiner |
| `deepMerge` | `deepMerge.ts` | Recursive object merge |
| `formatAuthors(authors)` | `formatAuthors.ts` | Joins author names |
| `formatDateTime(date)` | `formatDateTime.ts` | Formatted date string |
| `generateMeta(args)` | `generateMeta.ts` | Next.js `Metadata` from Payload `meta` fields |
| `mergeOpenGraph(og)` | `mergeOpenGraph.ts` | Merges site-default OG with page-level overrides |
| `resolveTwitterHandle(url)` | `resolveTwitterHandle.ts` | Extracts `@handle` from Twitter/X URL |
| `toKebabCase(str)` | `toKebabCase.ts` | String → `kebab-case` |

### Client Hooks (`'use client'`)

| Export | File | Description |
|---|---|---|
| `useClickableCard(ref)` | `useClickableCard.ts` | Promotes card click to inner link (`≤250 ms` click threshold) |
| `useDebounce(value, delay?)` | `useDebounce.ts` | Generic debounce hook (`delay = 200 ms`) |

## Invariants

- `generatePreviewPath` returns `null` when `slug` is nullish — callers must handle `null`.
- `getContactSocials` returns `null` on error instead of throwing.
- `getCachedGlobal` tag (`global_${slug}`) and `getCachedDocument` tag (`${collection}_${slug}`) must match tags emitted by `afterChange` hooks.

## Side Effects

- `getDocument.ts`, `getGlobals.ts`, and `getRedirects.ts` register Next.js `unstable_cache` entries.
- `getMeUser` makes an outbound fetch to `/api/users/me`.
