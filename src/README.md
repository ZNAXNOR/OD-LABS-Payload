# src

## Overview

Root source directory for the OD LABS Payload application. Contains all Payload CMS configuration, Next.js application code, shared components, utilities, and AI infrastructure.

**Tech Stack:** Next.js 16.4.5 · Payload CMS 3.93.0 · React 19 · TypeScript 5.7 · Tailwind v4 · PostgreSQL + pgvector (Neon) · S3 (Neon Object Storage)

## Root-level Configuration Files

| File | Purpose |
|---|---|
| `payload.config.ts` | Main Payload CMS configuration — collections, globals, plugins, DB adapter, S3, email |
| `environment.d.ts` | TypeScript ambient declarations for all required env vars |
| `payload-types.ts` | **Auto-generated** — do not edit. Regenerate with `pnpm payload generate:types` |
| `instrumentation.ts` | Server-side Sentry initialisation (Next.js instrumentation hook) |
| `instrumentation-client.ts` | Client-side Sentry initialisation |
| `cssVariables.js` | Shared CSS custom property tokens consumed by Tailwind config and SCSS |

## Data Fetching Entry Points

| File | Description |
|---|---|
| `getLegalPagesData.ts` | Fetches all published legal pages (tagged `legal-pages`) |
| `getPagesData.ts` | Fetches all published pages (tagged `pages`) |
| `getPostsData.ts` | Fetches all published posts with authors populated (tagged `posts`) |

## Subdirectories & Boundaries

| Subdirectory | Purpose |
|---|---|
| [`access/`](./access/README.md) | Reusable Payload access control functions |
| [`app/`](./app/README.md) | Next.js App Router — frontend routes and Payload admin panel |
| [`blocks/`](./blocks/README.md) | Payload block registry and RenderBlocks dispatcher |
| [`collections/`](./collections/README.md) | Payload collection configurations |
| [`components/`](./components/README.md) | Shared React components (Server + Client) |
| [`ContactSocials/`](./ContactSocials/README.md) | ContactSocials Payload Global config |
| [`email/`](./email/README.md) | Email HTML utility functions (escapeHtml, wrapEmailHtml) |
| [`endpoints/`](./endpoints/README.md) | Custom Payload endpoints (seed) |
| [`fields/`](./fields/README.md) | Reusable Payload field configurations |
| [`Footer/`](./Footer/README.md) | Footer Payload Global config and React Server Component |
| [`Header/`](./Header/README.md) | Header Payload Global config and React Server Component |
| [`heros/`](./heros/README.md) | Hero field group and CMS hero components |
| [`hooks/`](./hooks/README.md) | Reusable Payload collection hooks |
| [`lib/`](./lib/README.md) | Third-party service client wrappers (Uptime Kuma) |
| [`MegaMenu/`](./MegaMenu/README.md) | Full-screen Radix Dialog mega-menu |
| [`migrations/`](./migrations/README.md) | Payload database migration files |
| [`plugins/`](./plugins/README.md) | Payload plugin configurations |
| [`providers/`](./providers/README.md) | React context providers (Theme, HeaderTheme, MegaMenu, Tooltip) |
| [`Rail/`](./Rail/README.md) | Left and right sidebar rail components |
| [`search/`](./search/README.md) | Payload Search plugin integration |
| [`utilities/`](./utilities/README.md) | 22 shared utilities — cache tags, URLs, metadata, hooks |
| [`vectorize/`](./vectorize/README.md) | pgvector RAG knowledge pool — embeddings, retrieval, chat |

## Global Invariants

- `payload-types.ts` is auto-generated. Run `pnpm payload generate:types` after any schema change.
- `push: false` in the DB adapter — all schema changes require explicit migrations (`pnpm payload migrate`).
- Local API calls passing `user` **must** set `overrideAccess: false` to enforce access control.
- Hooks performing nested Payload operations **must** pass `req` to maintain transaction atomicity.
- `context.disableRevalidate = true` required for out-of-band mutations that handle their own cache invalidation.

## Verification

```bash
pnpm exec tsc --noEmit
pnpm lint
pnpm build
pnpm payload migrate:status
pnpm test:int
pnpm test:e2e
```
