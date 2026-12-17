# endpoints

## Overview

Custom Payload CMS REST endpoints that extend the default API surface. All endpoint handlers live in subdirectories; this directory is the mount point.

## Subdirectories & Boundaries

| Subdirectory | Purpose |
|---|---|
| [`seed/`](./seed/README.md) | Destructive demo-data seed endpoint (`POST /next/seed`). Admin-auth required. |

## Notes

- Endpoints are registered in `payload.config.ts` → `endpoints` array.
- AI chat endpoints (`/api/ai-chat`, `/api/ai-chat/suggestions`, `/api/ai-test-search`) are defined in `src/app/(payload)/api/` as Next.js route handlers, not in this directory.

## Verification

```bash
pnpm exec tsc --noEmit
pnpm lint
```
