# migrations

## Overview
Ordered PostgreSQL database migration registry (`src/migrations/index.ts`) and timestamped Drizzle/Payload migration scripts (`up`/`down`) that evolve the schema with `push: false` configured in `src/payload.config.ts` (Payload `.json` schema snapshot files also reside alongside migrations and are excluded from code inspection).

## Interface
- `[src/migrations/index.ts:migrations]` — Ordered list of `{ up, down, name }` migration objects imported by Payload CLI (`pnpm payload migrate`).
- `[src/migrations/20260927_171006_ai_vector.ts:up]` / `[down]` — Creates vector bulk-embedding enums, adds 3 `payloadcms-vectorize:*` values to `enum_payload_jobs_log_task_slug` and `enum_payload_jobs_task_slug`, creates `test_documents`, `vector_bulk_embeddings_runs`, `vector_bulk_embedding_input_metadata`, `vector_bulk_embeddings_batches`, and `odlabs_knowledge` (`vector(1536)` + `ivfflat` cosine index `lists=100`), plus `payload_locked_documents_rels` FKs/indexes.
- `[src/migrations/20260928_150741_add_vector_source_metadata.ts:up]` / `[down]` — Adds `page_title`, `page_slug`, `section`, and `block_type` columns to `odlabs_knowledge`.
- `[src/migrations/20261106_233000_add_placeholder_to_form_blocks.ts:up]` / `[down]` — Adds `placeholder` (`varchar`) to 9 `forms_blocks_*` tables (`checkbox`, `country`, `date`, `email`, `number`, `radio`, `state`, `text`, `textarea`).
- `[src/migrations/20261107_003000_compulsory_preview_step.ts:up]` / `[down]` — Adds `preview_step_title` (`DEFAULT 'Review & submit'`) and `preview_step_description` (`jsonb`) to `forms`.
- `[src/migrations/20261107_182500_add_object_key_to_media.ts:up]` / `[down]` — Adds `media._objectkey`, `pages_blocks_form_block.variant` (`DEFAULT 'default'`), and `users.reset_password_requested_at`.
- `[src/migrations/20261110_140000_add_megamenu_preview_fields.ts:up]` / `[down]` — Adds `meta_show_seo_image_in_mega_menu` and `meta_show_css_preview_in_mega_menu` (and `version_meta_*` columns) to `pages`, `posts`, `legal_pages`, `_pages_v`, `_posts_v`, and `_legal_pages_v`.

## Invariants
- Because `src/payload.config.ts` sets `push: false` on `postgresAdapter`, every collection, block, global, or plugin schema change requires a new migration registered in `[src/migrations/index.ts:migrations]`.
- Entries and ordering in `[src/migrations/index.ts:migrations]` are append-only once applied to PostgreSQL.
- `[src/migrations/20260927_171006_ai_vector.ts:up]` assumes the PostgreSQL `vector` extension (`extensions: ['vector']`) and 1536-dimensional embeddings matching `[src/vectorize/config.ts:vectorIntegration]`.
- `[src/migrations/20260927_171006_ai_vector.ts:down]` drops and recreates `enum_payload_jobs_log_task_slug` and `enum_payload_jobs_task_slug` with `('inline', 'schedulePublish')` and cascades drops across vector tables.

## Side Effects
- Executes direct PostgreSQL DDL statements (`CREATE TYPE`, `ALTER TYPE`, `CREATE TABLE`, `DROP TABLE`, `ALTER TABLE`, `CREATE INDEX`, `DROP INDEX`, `DISABLE ROW LEVEL SECURITY`) via ``db.execute(sql`...`)``.

## Verification
- Run: `pnpm exec tsc --noEmit`
- Run: `pnpm lint`
- Run: `pnpm test:int` (requires `.env` and PostgreSQL database connectivity per `vitest.config.mts` and `vitest.setup.ts`)
- Against target database: `pnpm payload migrate:status` and `pnpm payload migrate`
