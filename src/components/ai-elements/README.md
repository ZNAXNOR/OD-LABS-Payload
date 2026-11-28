# components/ai-elements

## Overview

Five `'use client'` primitive modules providing the low-level React components for the AI chat UI. These are consumed by `../AI/` and should not be used directly in Server Components.

## Interface

### `conversation.tsx`

```ts
export { Conversation, ConversationContent, ConversationDownload }
export { useStickToBottomContext }
```

- `Conversation` — outer scroll container; uses `useStickToBottomContext` to auto-scroll on new messages.
- `ConversationContent` — renders a list of `Message` items.
- `ConversationDownload` — triggers a `.txt` download of the full conversation transcript.

### `message.tsx`

```ts
export { Message, MessageResponse, MessageBranch }
```

- `Message` — single turn wrapper (user prompt + assistant response).
- `MessageResponse` — memoised assistant bubble; avoids re-rendering during streaming.
- `MessageBranch` — renders alternate response branches when available.

### `prompt-input.tsx`

```ts
export { PromptInputProvider, PromptInput }
```

- `PromptInput` — rich input supporting:
  - **Blob → data URL** conversion for image attachments.
  - **Screen capture** (`getDisplayMedia`).
  - **Drag-and-drop** file attachment.
- `PromptInputProvider` — context providing input state to sibling components.

### `sources.tsx`

Renders source citation cards linked back to the originating content page.

### `suggestion.tsx`

Renders quick-start suggestion chips (populated by `/api/ai-chat/suggestions`).

## Invariants

- All five modules carry `'use client'` — never import them into Server Components.
- `MessageResponse` is `React.memo`-wrapped; avoid passing new object references on every render.
- Blob conversion in `prompt-input.tsx` is synchronous on the main thread for small files; large files will block.

## Side Effects

- `ConversationDownload` triggers a browser file download.
- `PromptInput` calls `navigator.mediaDevices.getDisplayMedia` (screen capture prompt).
- `useStickToBottomContext` attaches `scroll` event listeners.

## Verification

```bash
pnpm exec tsc --noEmit
pnpm lint
```
