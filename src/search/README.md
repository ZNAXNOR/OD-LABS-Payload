# search

## Overview
Payload `@payloadcms/plugin-search` integration schemas and sync hook for indexing `posts`, paired with the client-side debounced search input component.

## Interface
- `[src/search/Component.tsx:Search]` — `'use client'` `React.FC` rendering a search form (`Input#search`, `Label`) that debounces input via `[src/utilities/useDebounce.ts:useDebounce]` and navigates to `/search` or `/search?q=...` with `next/navigation` `useRouter`.
- `[src/search/beforeSync.ts:beforeSyncWithSearch]` — `BeforeSync` hook wired into `searchPlugin` (`[src/plugins/index.ts:plugins]`) that copies `slug`, resolves `meta.{title,image,description}`, and normalizes `categories` (fetching missing category documents with `req.payload.findByID`).
- `[src/search/fieldOverrides.ts:searchFields]` — Read-only `Field[]` defining indexed `slug`, `meta` group (`title`, `description`, `image`), and `categories` array (`relationTo`, `categoryID`, `title`).

## Invariants
- Schema alignment: every transformed property emitted by `[src/search/beforeSync.ts:beforeSyncWithSearch]` (`slug`, `meta.{title,description,image}`, `categories[].{relationTo,categoryID,title}`) must match `[src/search/fieldOverrides.ts:searchFields]`.
- Transaction safety: `[src/search/beforeSync.ts:beforeSyncWithSearch]` passes `req` to `req.payload.findByID` when resolving category IDs.
- Client/server boundary: `[src/search/Component.tsx:Search]` is a `'use client'` Next.js component, whereas `[src/search/beforeSync.ts:beforeSyncWithSearch]` and `[src/search/fieldOverrides.ts:searchFields]` are server-side Payload plugin modules.

## Side Effects
- Client navigation: `[src/search/Component.tsx:Search]` invokes `router.push(...)` inside `useEffect` whenever `debouncedValue` changes (including initial mount with empty string).
- Database reads and error logging: `[src/search/beforeSync.ts:beforeSyncWithSearch]` queries `categories` via `req.payload.findByID` and logs via `console.error` if a category ID is not found.

## Verification
- Run: `pnpm exec tsc --noEmit`
- Run: `pnpm lint`
- Run: `pnpm test:int` (requires `.env` and PostgreSQL database connectivity per `vitest.config.mts` and `vitest.setup.ts`)
