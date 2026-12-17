# plugins

## Overview
Payload CMS plugin assembly wired into `src/payload.config.ts`, integrating Sentry monitoring, Redirects, Nested Docs, SEO, Search, S3 storage, customized multi-step Form Builder behavior, and `payloadcms-vectorize` knowledgebase indexing.

## Interface
- `[src/plugins/index.ts:plugins]` — Ordered `Plugin[]` exporting `sentryPlugin` (`enabled: process.env.NODE_ENV === 'production'`), `redirectsPlugin` (`['pages', 'posts']`, `afterChange: [revalidateRedirects]`), `nestedDocsPlugin` (`['categories']`), `seoPlugin` (`generateTitle`, `generateURL`, `excludeFromIndex` field), `formBuilder`, `searchPlugin` (`['posts']`, `beforeSyncWithSearch`, `searchFields`), `...vectorizePlugins`, and `s3Storage` (`enabled: Boolean(process.env.AWS_S3_BUCKET)` for `media`).
- `[src/plugins/formBuilder.ts:formBuilder]` / `[src/plugins/formBuilder.ts:formBuilderPluginConfig]` (re-exported by `src/plugins/index.ts`) — Configures `formBuilderPlugin` (`date`, `radio`, `payment: false`), `beforeEmail` template replacement (`{{formSubmissionID}}`) + `[src/email/template.ts:wrapEmailHtml]`, block `placeholder` injection, `formLayout` (`'standard' | 'multiStep'`), `steps` array, `previewStep` group, `privacyConsent` group (requiring a `privacy-policy` `legal-pages` doc when enabled), and `afterRead`/`beforeValidate`/`beforeChange` normalization hooks.
- `[src/plugins/vectorize.ts:vectorizePlugin]` — Configures `payloadVectorize` over `odlabs_knowledge` for `pages` and `posts` (`doc._status === 'published' && !doc.meta?.excludeFromIndex`), using OpenAI `text-embedding-3-small` real-time and bulk embeddings (`v1.1.0`) and queues `odlabs-vectorize-realtime`, `odlabs-vectorize-bulk-prepare`, and `odlabs-vectorize-bulk-poll`.
- `[src/plugins/vectorize.ts:vectorizeHooksPlugin]` — Attaches `afterChange` hooks to `pages` and `posts` calling `deleteDocumentEmbeddings` when `doc.meta?.excludeFromIndex` is truthy.
- `[src/plugins/vectorize.ts:vectorizeAdminEndpointsPlugin]` — Groups generated AI collections (`vector-bulk-embeddings-runs`, `vector-bulk-embeddings-batches`, `vector-bulk-embedding-input-metadata`, `odlabs_knowledge`) under `admin.group: 'AI'`, clears custom `beforeList`/`beforeDocumentControls`, and guards `/vector-bulk-embed` and `/vector-retry-failed-batch` to require `req.user` (HTTP 401 otherwise).
- `[src/plugins/vectorize.ts:vectorizePlugins]` — Ordered `[vectorizePlugin, vectorizeHooksPlugin, vectorizeAdminEndpointsPlugin]` (re-exported by `src/plugins/index.ts`).

## Invariants
- Registration order: `[src/plugins/vectorize.ts:vectorizePlugin]` must run before `[src/plugins/vectorize.ts:vectorizeAdminEndpointsPlugin]` so generated collections and bulk endpoints exist before admin/auth wrapping.
- Multi-step Form Builder integrity: `[src/plugins/formBuilder.ts:formBuilder]` `beforeValidate`/`beforeChange` hooks enforce `data.fields = []` for `multiStep` forms (avoiding `forms_blocks_*` Postgres primary-key conflicts) and `data.steps = []` for `standard` forms, strip legacy `type === 'preview'` steps or invalid blocks, default `previewStep.title` to `'Review & submit'`, and require unique field names across steps.
- Exclusion cleanup: `[src/plugins/vectorize.ts:vectorizeHooksPlugin]` deletes embeddings only on truthy `meta.excludeFromIndex`, preserving published embeddings during draft edits.
- Endpoint authorization & job queues: `/vector-bulk-embed` and `/vector-retry-failed-batch` require an authenticated `req.user`, and queue names in `[src/plugins/vectorize.ts:vectorizePlugin]` must match `jobs.autoRun` in `src/payload.config.ts`.
- Storage configuration: when `AWS_S3_BUCKET` is set in `[src/plugins/index.ts:plugins]`, `AWS_ENDPOINT_URL_S3`, `AWS_REGION`, `AWS_ACCESS_KEY_ID`, and `AWS_SECRET_ACCESS_KEY` must be configured (`forcePathStyle: true`).

## Side Effects
- PostgreSQL writes/deletes in vectorize/plugin collections and `deleteDocumentEmbeddings` calls (`[src/plugins/vectorize.ts:vectorizeHooksPlugin]`).
- Outbound OpenAI embedding API calls (`text-embedding-3-small`) via `@ai-sdk/openai` and `[src/vectorize/openaiBulkEmbeddings.ts:createOpenAIBulkEmbeddingsFns]` (`OPENAI_API_KEY`).
- S3 object uploads/reads on `media` when `AWS_S3_BUCKET` is enabled.
- Sentry telemetry in production (`NODE_ENV === 'production'`), email HTML wrapping in `formBuilder` `beforeEmail`, and `'redirects'` cache tag invalidation via `revalidateRedirects`.

## Verification
- Run: `pnpm exec tsc --noEmit`
- Run: `pnpm lint`
- Run: `pnpm test:int` (requires `.env` and PostgreSQL database connectivity per `vitest.config.mts` and `vitest.setup.ts`)
