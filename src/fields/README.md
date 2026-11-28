# fields

## Overview
Reusable Payload CMS field builders, default Lexical rich-text editor configuration, and inline rich-text styling tokens shared across collections, globals, blocks, and frontend rich-text rendering.

## Interface
- `[src/fields/defaultLexical.ts:defaultLexical]` — Root `lexicalEditor` configuration (used in `src/payload.config.ts`) enabling `ParagraphFeature`, `UnderlineFeature`, `BoldFeature`, `ItalicFeature`, and `LinkFeature` (`enabledCollections: ['pages', 'posts']`) with custom required `url` validation for non-internal links.
- `[src/fields/link.ts:LinkAppearances]` — Union type `'default' | 'outline' | 'underline'`.
- `[src/fields/link.ts:appearanceOptions]` — Map of `LinkAppearances` values to `{ label, value }` option objects.
- `[src/fields/link.ts:link]` — Factory function accepting `{ appearances?, disableLabel?, overrides? }` and returning a `GroupField` named `'link'` merged via `[src/utilities/deepMerge.ts:deepMerge]`.
- `[src/fields/linkGroup.ts:linkGroup]` — Factory function accepting `{ appearances?, overrides? }` and returning an `ArrayField` named `'links'` wrapping `[src/fields/link.ts:link]`, merged via `[src/utilities/deepMerge.ts:deepMerge]`.
- `[src/fields/textStateConfig.ts:textStateConfig]` — `as const` color style preset map (`color.accent`: `#FF3B30`, `color.muted`: `#A6ABB8`, `color.light`: `#F4F4F0`) shared with the frontend RichText renderer.

## Invariants
- Internal reference targets in both `[src/fields/defaultLexical.ts:defaultLexical]` (`LinkFeature.enabledCollections`) and `[src/fields/link.ts:link]` (`reference.relationTo`) are restricted to `['pages', 'posts']` (`'legal-pages'` is excluded).
- `[src/fields/defaultLexical.ts:defaultLexical]` requires a truthy `url` whenever `siblingData.linkType !== 'internal'`; `[src/fields/link.ts:link]` marks `reference` (`type === 'reference'`) and `url` (`type === 'custom'`) conditionally visible and required.
- `[src/fields/textStateConfig.ts:textStateConfig]` style keys (`color.accent`, `color.muted`, `color.light`) must stay synchronized with frontend RichText rendering.
- Overrides supplied to `[src/fields/link.ts:link]` and `[src/fields/linkGroup.ts:linkGroup]` are merged using `[src/utilities/deepMerge.ts:deepMerge]` (objects merge recursively; arrays/primitives overwrite).

## Side Effects
- None at runtime; exports pure Payload editor/field schemas and style constants.

## Verification
- Run: `pnpm exec tsc --noEmit`
- Run: `pnpm lint`
- Run: `pnpm test:int` (requires `.env` and PostgreSQL database connectivity per `vitest.config.mts` and `vitest.setup.ts`)
