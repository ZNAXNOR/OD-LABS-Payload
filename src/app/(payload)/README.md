# app/(payload)

## Overview

Payload CMS Admin Panel route group and custom Next.js API route handlers for AI chat, test search, and Sentry diagnostics.

## Interface

### Admin Panel

| File | Purpose |
|---|---|
| `layout.tsx` | Payload Admin root layout |
| `admin/[[...segments]]/page.tsx` | Catch-all admin SPA page |
| `admin/importMap.js` | **Auto-generated** — do not edit manually. Regenerate with `pnpm payload generate:importmap`. |

### REST & GraphQL Pass-through

| Route | Description |
|---|---|
| `api/[...slug]/route.ts` | Catch-all forwarding all `/api/*` requests to Payload's REST handler |
| `api/graphql/route.ts` | GraphQL endpoint |
| `api/graphql-playground/route.ts` | GraphQL Playground (disable in production if not needed) |

### AI Chat — `api/ai-chat/route.ts`

```ts
POST /api/ai-chat
```

Request schema:
- `query: string` — MAX_QUERY_LENGTH = 4 000 chars
- `scope: ContentScope` — `'all' | 'pages' | 'posts'`
- `history: Message[]` — MAX_HISTORY_MESSAGES = 20

Processing:
1. Validates `ContentScope`.
2. Strips legacy source-URL prefixes (`Page:/`, `Section:/`, `Part:/`).
3. Deduplicates source URLs in the response.
4. Streams tokens back via `ReadableStream`.

### AI Suggestions — `api/ai-chat/suggestions/route.ts`

```ts
POST /api/ai-chat/suggestions
```

Returns quick-start suggestion chips for the AI interface `Initial` view.

### AI Test Search — `api/ai-test-search/route.ts`

```ts
GET /api/ai-test-search
```

> [!CAUTION]
> **Unauthenticated** diagnostic RAG endpoint. Calls `answerKnowledgeQuery` directly. Must be gated or removed before production traffic.

### Sentry Example — `api/sentry-example-api/route.ts`

> [!WARNING]
> Always throws an error — intended for Sentry SDK validation only. Has **no dev-only guard** and will trigger real Sentry events in production.

## Invariants

- `admin/importMap.js` is auto-generated. Never edit manually; run `pnpm payload generate:importmap` after adding custom admin components.
- `MAX_QUERY_LENGTH = 4 000` and `MAX_HISTORY_MESSAGES = 20` are enforced server-side in `ai-chat/route.ts`.
- `/api/ai-test-search` must not be reachable by unauthenticated users in production.

## Side Effects

- `ai-chat` streams to OpenAI (billable, latency-sensitive).
- `ai-test-search` calls `answerKnowledgeQuery` (OpenAI Embeddings + Chat, billable, unauthenticated).
- `sentry-example-api` sends a real Sentry event on every invocation.

## Verification

```bash
pnpm exec tsc --noEmit
pnpm lint
pnpm payload generate:importmap   # if admin components changed
pnpm test:int
pnpm test:e2e
```
