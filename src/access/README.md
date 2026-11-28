# access

## Overview
Reusable Payload CMS access-control predicates shared across collections and globals to enforce public, authenticated-only, and published-or-authenticated authorization boundaries.

## Interface
- `[src/access/anyone.ts:anyone]` — Payload `Access` function returning `true` for all callers.
- `[src/access/authenticated.ts:authenticated]` — Typed `isAuthenticated` (`AccessArgs<User> => boolean`) returning `Boolean(user)` from `req.user`.
- `[src/access/authenticatedOrPublished.ts:authenticatedOrPublished]` — Payload `Access` function returning `true` when `req.user` is present, or `{ _status: { equals: 'published' } }` for unauthenticated requests.

## Invariants
- `[src/access/authenticatedOrPublished.ts:authenticatedOrPublished]` returns a row-level query constraint (`{ _status: { equals: 'published' } }`) for anonymous callers; it must only be used for collection-level access on draft/version-enabled collections carrying `_status` (`Pages`, `Posts`, `LegalPages`) and never as field-level access.
- `[src/access/anyone.ts:anyone]` and `[src/access/authenticated.ts:authenticated]` return strictly boolean decisions.
- Payload Local API calls bypass all access predicates by default when `user` is omitted or `overrideAccess: false` is not supplied.

## Side Effects
- None; all exported access functions are pure, stateless predicates.

## Verification
- Run: `pnpm exec tsc --noEmit`
- Run: `pnpm lint`
- Run: `pnpm test:int` (requires `.env` and PostgreSQL database connectivity per `vitest.config.mts` and `vitest.setup.ts`)
