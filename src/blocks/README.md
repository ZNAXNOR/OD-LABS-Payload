# blocks

## Overview

Payload block definitions and `RenderBlocks` page-layout dispatcher.

## Interface

### `src/blocks/RenderBlocks.tsx`

```tsx
export const RenderBlocks: React.FC<{
  blocks: Page['layout'][0][]
}>
```

Dispatches `blockType` keys to block components:

| `blockType` | Component | Source | Notes |
|---|---|---|---|
| `archive` | `ArchiveBlock` | `ArchiveBlock/Component.tsx` | Queries `posts` via Local API without `overrideAccess: false` ⚠️ |
| `content` | `ContentBlock` | [`Content/`](./Content/README.md) | Three layout variants (`default`, `capabilities`, `testimonial`) |
| `cta` | `CallToActionBlock` | `CallToAction/Component.tsx` | Rich text + up to 2 links |
| `formBlock` | `FormBlock` | [`Form/`](./Form/README.md) | Single/multi-form builder integration |
| `mediaBlock` | `MediaBlock` | `MediaBlock/Component.tsx` | Image/video media wrapper |
| `aiBlock` | `AIBlockComponent` | `AIBlock/Component.tsx` | Mounts `AIInterface` |
| `calBooking` | `CalBookingBlock` | `CalBooking/Component.tsx` | Client Cal.com embed (`loadCalEmbed` guards `window.Cal` / `current.loaded`) |

### Inline & Standalone Blocks (Not in `RenderBlocks`)

| Directory | Usage |
|---|---|
| `Banner/` | Registered in Lexical `BlocksFeature` for inline rich-text callouts |
| `Code/` | Registered in Lexical `BlocksFeature` for inline syntax-highlighted code |
| `RelatedPosts/` | Rendered directly on post pages; no Payload block config |

## Invariants

> [!WARNING]
> `ArchiveBlock` (`src/blocks/ArchiveBlock/Component.tsx`) calls `payload.find({ collection: 'posts', ... })` without `overrideAccess: false`, which bypasses access control and can expose draft posts.

- Adding a new page-level block requires registering its `blockType` key in `src/blocks/RenderBlocks.tsx` as well as in the `Pages` collection `layout` field.

## Subdirectories & Boundaries

| Subdirectory | Purpose |
|---|---|
| [`Content/`](./Content/README.md) | `content` block — default/capabilities/testimonial variants |
| [`Form/`](./Form/README.md) | `formBlock` — single/multi form with 13 field types |
