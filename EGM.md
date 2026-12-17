# OD LABS — Architecture Blueprint (EGM)

> Elephant-Goldfish Model root contract. Authoritative system-wide architectural reference for the OD LABS Payload repository. Maintained alongside module-level `README.md` contracts; never auto-generated.

## System Overview

OD LABS is a content-driven website and AI-RAG platform built on Next.js + Payload CMS with PostgreSQL/pgvector and S3-backed media.

| Layer | Technology |
|---|---|
| Framework | Next.js 16.4.5 (App Router, `output: 'standalone'`) |
| CMS | Payload CMS 3.93.0 |
| UI | React 19.3.1, Tailwind CSS v4, Radix UI, shadcn/ui |
| Language | TypeScript 5.7.3 |
| Database | PostgreSQL + pgvector |
| Object Storage | S3-compatible (`@payloadcms/storage-s3`, enabled when `AWS_S3_BUCKET` is set) |
| Email | Resend (`@payloadcms/email-resend`) |
| AI | OpenAI (`text-embedding-3-small` embeddings, `gpt-5-mini` chat) via Vercel AI SDK |
| Vectorize | `payloadcms-vectorize@1.1.0` + `@payloadcms-vectorize/pg@1.1.0` |
| Monitoring | Sentry (`@sentry/nextjs`), Uptime Kuma |
| Deployment | Docker (`Dockerfile`, `Dockerfile.ci`, `output: 'standalone'`) and/or Vercel |
| Package Manager & Runtime | `pnpm@12.16.1` (`engines`: `node: "^18.20.2 || >=20.9.0"`, `pnpm: ">=9"`) |

## Root Infrastructure & Configuration

| File | Responsibility |
|---|---|
| `next.config.ts` | Standalone output, `serverExternalPackages: ['payloadcms-vectorize', '@payloadcms-vectorize/pg']`, Sass load paths, `images.localPatterns` (`/api/media/file/**`), `redirects`, Sentry (`withSentryConfig`) + Payload (`withPayload`) wrappers |
| `redirects.ts` | Static Next.js redirect rules imported by `next.config.ts` |
| `tsconfig.json` | Strict TypeScript config with `@/*` → `./src/*` and `@payload-config` → `./src/payload.config.ts` |
| `Dockerfile` / `Dockerfile.ci` / `docker-compose.yml` | Containerized standalone runtime and local infrastructure |
| `next-sitemap.config.cjs` | Postbuild sitemap generation (`postbuild` script) |
| `src/payload.config.ts` | Payload CMS config: DB adapter (`push: false`, `extensions: ['vector']`), collections, globals, plugins, Resend, and cron job queues |

## Collections & Globals

### Application Collections (`src/payload.config.ts`)

| Slug | Purpose |
|---|---|
| `pages` | Main site pages with ISR, drafts, versioning |
| `posts` | Blog posts with authors, categories, versioning |
| `legal-pages` | Legal/compliance pages |
| `media` | S3-backed file uploads |
| `categories` | Nested post categorisation (`@payloadcms/plugin-nested-docs`) |
| `users` | Auth users with RBAC roles |
| `test-documents` | AI knowledgebase test corpus (`src/collections/AI_Knowledgebase/TestDocments.ts`) |

### Plugin-Managed Collections (`src/plugins/index.ts`)

| Slug | Plugin |
|---|---|
| `redirects` | `@payloadcms/plugin-redirects` (pages, posts) |
| `forms` / `form-submissions` | `@payloadcms/plugin-form-builder` |
| `search` | `@payloadcms/plugin-search` (posts) |
| `payload-jobs` | Payload jobs queue (vectorize realtime & bulk queues) |
| `odlabs_knowledge` | `payloadcms-vectorize` / `@payloadcms-vectorize/pg` (pgvector table, 1536 dims) |

### Globals (`src/payload.config.ts`)

| Slug | Purpose | Cache Tag |
|---|---|---|
| `header` | Site header nav config | `global_header` |
| `footer` | Site footer config | `global_footer` |
| `contact-socials` | Contact and social link data | `global_contact-socials` |

## AI / RAG Pipeline

```
User query
  → POST /api/ai-chat (MAX_QUERY_LENGTH=4000, MAX_HISTORY_MESSAGES=20)
  → searchKnowledge() [src/vectorize/search.ts — pgvector oversample 4× (cap 20), filters published & !excludeFromIndex]
  → OpenAI gpt-5-mini (streamed via AI SDK)
  → DefaultChatTransport to AIInterface client
```

Embedding model: `text-embedding-3-small` (`dims: 1536`, `ivfflatLists: 100`). Chunking: `MAX_CHUNK_CHARACTERS = 6000`. Bulk batching: `MAX_BATCH_REQUESTS = 1000`.

## Theme System

Four presets applied via `data-theme` on `<html>`: `od-light` (default), `od-dark`, `od-light-contrast`, `od-dark-contrast`. Persisted in `localStorage['payload-theme']` and applied before first paint by `InitTheme`.

## Cache Tags

`pages`, `posts`, `legal-pages`, `pages-navigation`, `legal-pages-navigation`, `pages-sitemap`, `legal-pages-sitemap`, `posts-sitemap`, `global_header`, `global_footer`, `global_contact-socials`, `redirects`, plus per-document `${collection}_${slug}` tags via `getCachedDocument`.

## Environment Variables

- **Required (`src/environment.d.ts`):** `DATABASE_URL`, `PAYLOAD_SECRET`, `NEXT_PUBLIC_SERVER_URL`, `VERCEL_PROJECT_PRODUCTION_URL`
- **Services:** `OPENAI_API_KEY`, `RESEND_API_KEY`, `AWS_S3_BUCKET`, `AWS_ENDPOINT_URL_S3`, `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `SENTRY_ORG`, `SENTRY_PROJECT`, `SENTRY_AUTH_TOKEN`
- **Infrastructure:** `PREVIEW_SECRET`, `CRON_SECRET`, `UPTIME_KUMA_STATUS_API_URL`, `NEXT_PUBLIC_GA_ID`

## Global Invariants

1. **`push: false`:** The Postgres adapter never pushes schema changes automatically. All schema changes require explicit migrations (`pnpm payload migrate`).
2. **`overrideAccess: false`:** When passing `user` to any Local API call, always set `overrideAccess: false` to enforce permissions.
3. **`req` in hooks:** Always pass `req` to nested Payload operations inside hooks to preserve transaction atomicity.
4. **`context.disableRevalidate = true`:** Set on out-of-band mutations (bulk updates, seed) that manage their own cache invalidation.
5. **Vectorize dimension parity:** `vectorIntegration` (`odlabs_knowledge.dims = 1536` in `src/vectorize/config.ts`) must match `text-embedding-3-small` output dimensions.
6. **`serverExternalPackages`:** Both `'payloadcms-vectorize'` and `'@payloadcms-vectorize/pg'` must remain in `next.config.ts → serverExternalPackages` so Drizzle table state is shared across Next.js bundles.
7. **Generated files:** `src/payload-types.ts` (`pnpm generate:types`) and `src/app/(payload)/admin/importMap.js` (`pnpm generate:importmap`) are auto-generated; never hand-edit.

## Cross-Cutting Issues Requiring Human Review

Module-specific issues are tracked in their respective module `README.md` contracts. Key cross-cutting or security-sensitive items:

- **Unauthenticated RAG diagnostic endpoint:** `GET /api/ai-test-search` (`src/app/(payload)/api/ai-test-search/route.ts`) has no auth guard and invokes `answerKnowledgeQuery` (unused elsewhere).
- **Draft exposure risk in `ArchiveBlock`:** `src/blocks/ArchiveBlock/Component.tsx` queries `posts` via Local API without `overrideAccess: false`.
- **Production Sentry diagnostic routes:** `src/app/(frontend)/sentry-example-page/` and `src/app/(payload)/api/sentry-example-api/` have no dev-only guard.
- **Unprotected test collection:** `src/collections/AI_Knowledgebase/TestDocments.ts` has a typo filename and no explicit `access` config.
- **Design system doc drift:** `docs/design-system/` documents sRGB hex tokens while `src/app/(frontend)/globals.css` implements OKLCH tokens.

## Source Map

| Area | Contract |
|---|---|
| Source root | [`src/README.md`](./src/README.md) |
| Scripts | [`scripts/README.md`](./scripts/README.md) |
