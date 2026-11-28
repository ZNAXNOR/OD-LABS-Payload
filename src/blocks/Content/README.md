# blocks/Content

## Overview

The `content` Payload block (slug: `'content'`) with three layout variants: `default`, `capabilities`, and `testimonial`. Each variant renders differently and uses distinct field configurations.

## Interface

### `src/blocks/Content/config.ts`

```ts
slug: 'content'
// fields: layout select (default | capabilities | testimonial) + variant-conditional columns
```

Field sets are partitioned by `blockData.layout` — each variant exposes different columns/fields.

### `src/blocks/Content/Component.tsx` — `ContentBlock`

```tsx
export function ContentBlock({ blockData }: { blockData: ContentBlockType }): JSX.Element
```

Dispatches to sub-renderers based on `blockData.layout`.

### Layout Variants

| Variant | Description |
|---|---|
| `default` | Rich text columns with optional size control via `SizeSlider` |
| `capabilities` | Parses **Lexical JSON** to extract `title` / `description` pairs from the rich text AST |
| `testimonial` | Carousel (`'use client'`, `aria-live`) of testimonial cards |

### `SizeSlider` integration

The `default` variant uses `SizeSlider` for column sizing. `SizeSlider` returns `null` for size `0` (zero). `Default_ContentBlock` returns `null` for a zero-width column — columns with size 0 are hidden.

## Invariants

- **Lexical AST parsing in `capabilities`**: The `capabilities` variant parses raw Lexical JSON to extract `title`/`description`. If the Lexical editor schema changes, this parser must be updated.
- **Zero-size columns**: `SizeSlider` value `0` causes the column renderer to return `null` — ensure CMS content does not set columns to 0 unintentionally.
- **`aria-live` on testimonial**: The testimonial carousel uses `aria-live` for accessibility — test with screen readers after changes.

## Side Effects

- `testimonial` carousel: manages internal `useState` for active index; `'use client'`.

## Verification

```bash
pnpm exec tsc --noEmit
pnpm lint
pnpm test:e2e
```
