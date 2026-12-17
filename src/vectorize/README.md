# vectorize

## Overview

pgvector-backed RAG knowledge pool integration powered by `payloadcms-vectorize@1.1.0` and `@payloadcms-vectorize/pg@1.1.0`. Embeds content from `pages` and `posts` into the `odlabs_knowledge` PostgreSQL table and exposes retrieval and RAG helpers using OpenAI.

| Constant | Value | Source |
|---|---|---|
| Knowledge pool | `odlabs_knowledge` | `config.ts` |
| Dimensions | `1536` | `config.ts` |
| IVFFlat lists | `100` | `config.ts` |
| Embedding model | `text-embedding-3-small` | `openaiBulkEmbeddings.ts`, `src/plugins/vectorize.ts` |
| Max chunk size | `6_000` chars | `splitTextIntoChunks.ts` |
| Max batch requests | `1_000` | `openaiBulkEmbeddings.ts` |
| Retrieval oversample | `Math.min(Math.max(limit * 4, limit), 20)` | `search.ts` |
| Chat model | `gpt-5-mini` | `rag.ts` |

## Interface

### `src/vectorize/config.ts`

```ts
export const vectorIntegration = createPostgresVectorIntegration({
  odlabs_knowledge: { dims: 1536, ivfflatLists: 100 },
})
```

Wired in two places:
- `src/payload.config.ts` → `db: postgresAdapter({ afterSchemaInit: [vectorIntegration.afterSchemaInitHook] })`
- `src/plugins/vectorize.ts` → `vectorizePlugin` (`dbAdapter: vectorIntegration.adapter`)

### `src/vectorize/search.ts`

```ts
export async function searchKnowledge(
  query: string,
  limit = 5,
  scope: ContentScope = 'all',
): Promise<KnowledgeResult[]>
```

Initializes Payload via `getPayload`, resolves `getVectorizedPayload(payload)`, oversamples candidates (4× `limit`, capped at 20), and verifies current `_status === 'published'` and `!excludeFromIndex` on source documents.

### `src/vectorize/rag.ts`

```ts
export async function answerKnowledgeQuery(query: string): Promise<{
  answer: string
  sources: KnowledgeSource[]
}>
```

Calls `searchKnowledge(query, 5)` and `generateText` with `openai('gpt-5-mini')`.

> [!WARNING]
> `answerKnowledgeQuery` is only called by the unauthenticated diagnostic endpoint `GET /api/ai-test-search` (`src/app/(payload)/api/ai-test-search/route.ts`). Production AI chat (`/api/ai-chat`) calls `searchKnowledge` directly.

### Other Modules

| File | Responsibility |
|---|---|
| `lexicalToText.ts` | Extracts plain text from Payload Lexical JSON |
| `splitTextIntoChunks.ts` | Exports `splitTextIntoChunks(text, maxCharacters = 6_000)` |
| `pagesToKnowledgePool.ts` | Maps `pages` documents into `odlabs_knowledge` chunks |
| `postsToKnowledgePool.ts` | Maps `posts` documents into `odlabs_knowledge` chunks |
| `openaiBulkEmbeddings.ts` | Exports `createOpenAIBulkEmbeddingsFns()` for OpenAI Batch API (`MAX_BATCH_REQUESTS = 1_000`) |

## Invariants

- **Dimension parity:** `odlabs_knowledge.dims` (`1536`) in `config.ts` must match `text-embedding-3-small` output dimensions.
- **`serverExternalPackages`:** Both `'payloadcms-vectorize'` and `'@payloadcms-vectorize/pg'` must stay in `next.config.ts → serverExternalPackages` so Drizzle table state is shared across bundles.
- **Eligibility gate:** `searchKnowledge` must re-verify `_status === 'published'` and `!excludeFromIndex` after vector search.
- **Env:** `OPENAI_API_KEY` is required at runtime for embeddings and chat.

## Side Effects

- Reads/writes rows in `odlabs_knowledge` (pgvector table).
- Makes outbound OpenAI API calls (real-time and Batch API).

## Verification

```bash
pnpm payload migrate:status
```
