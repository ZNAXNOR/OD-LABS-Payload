# components/AI

## Overview

Full-screen AI chat interface rendered as a client-side overlay. Manages two modes (`initial` and `conversation`) and communicates with the backend via POST `/api/ai-chat`.

## Interface

### `src/components/AI/index.tsx` — `AIInterface`

```ts
export function AIInterface(): JSX.Element
```

Top-level mount. Toggles between `Initial` (empty state) and `Active` (conversation state) based on message history.

### `src/components/AI/contentScopes.ts`

```ts
export type ContentScope = 'all' | (typeof CONTENT_CATEGORIES)[number]['value'] // 'all' | 'pages' | 'posts'
export const CONTENT_SCOPES: ...
```

Sent with each chat request to narrow retrieval scope.

### `src/components/AI/useAIInterface.tsx`

```ts
export const useAIInterface = (scope: ContentScope)
```

Uses `DefaultChatTransport` (`api: '/api/ai-chat'`, `body: { scope }`) with `useChat`.

### Sub-components

| Component | Location | Responsibility |
|---|---|---|
| `Composer` | `Composer/Component.tsx` | Text input + scope selector |
| `Header` | `Header/Component.tsx` | Title bar with close/minimize |
| `Initial` | `ConversationContainer/Initial.tsx` | Empty state with quick-start suggestions |
| `Active` | `ConversationContainer/Active.tsx` | Conversation display, source citations |
| `ConversationNavigator` | `ConversationContainer/ConversationNavigator/Component.tsx` (`Logic.ts`) | Scroll-to-message nav (MAX=10 messages) |
| `SectionPanel` | `ConversationContainer/SectionPanel/Component.tsx` | Collapsible panel wrapper |

### Source ID format

```
sourceId = "<collection>:<documentId>"
// e.g. "pages:abc123", "posts:xyz456"
```

### Suggestions endpoint

`Active` fetches quick-suggestion chips via POST `/api/ai-chat/suggestions`.

## Invariants

- **DOM ID coupling**: The transcript container uses `id="conversation-transcript"`. Individual messages use `id="message-${id}"`. `ConversationNavigator` queries these IDs directly — renaming them breaks navigation.
- **MAX history**: `ConversationNavigator` renders at most 10 message entries.
- **Transport**: Uses `DefaultChatTransport` (streaming POST) — not REST polling.

## Side Effects

- Streams tokens from `/api/ai-chat` (OpenAI via Payload endpoint).
- Fetches suggestions from `/api/ai-chat/suggestions`.
- Mutates DOM: scrolls `#conversation-transcript`.
