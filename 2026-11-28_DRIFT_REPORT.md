# EGM Drift Report — 2026-11-28

Generated via `/egm-drift-report` against `EGM.md` and all 37 `README.md` contracts under `src/` and `scripts/`.

## `src/vectorize/README.md`

- **Resolved:** `index.ts`, `createOpenAIBulkEmbeddingsFns.ts`, and `searchKnowledge.ts` did not exist; corrected to `config.ts`, `openaiBulkEmbeddings.ts`, and `search.ts`.
- **Resolved:** `vectorIntegration` uses `createPostgresVectorIntegration(...)` in `config.ts` and is wired in `src/payload.config.ts` (`db.afterSchemaInit`) and `src/plugins/vectorize.ts` (`vectorizePlugin`).
- **Resolved:** `searchKnowledge` and `answerKnowledgeQuery` do not accept `payload`; corrected signatures to `searchKnowledge(query, limit = 5, scope = 'all')` and `answerKnowledgeQuery(query)`.

## `src/components/AI/README.md`

- **Resolved:** `src/components/AI/hooks/useAIInterface.ts` did not exist; corrected to `src/components/AI/useAIInterface.tsx` (`useAIInterface(scope: ContentScope)`).
- **Resolved:** Sub-component paths updated to actual files (`Composer/Component.tsx`, `Header/Component.tsx`, `ConversationContainer/Initial.tsx`, `ConversationContainer/Active.tsx`, `ConversationContainer/ConversationNavigator/Component.tsx` + `Logic.ts`, `ConversationContainer/SectionPanel/Component.tsx`).
- **Resolved:** Removed duplicated generic verification block.

## `src/components/Media/README.md`

- **Resolved:** `ImageMedia.tsx` and `VideoMedia.tsx` did not exist at root; corrected to `ImageMedia/index.tsx` and `VideoMedia/index.tsx`.
- **Resolved:** Removed duplicated generic verification block.

## `src/components/SizeSlider/README.md`

- **Resolved:** `src/components/SizeSlider/constants.ts` did not exist; `CANONICAL_POINTS`, `ALL_CANONICAL_KEYS`, `getVisiblePoints`, and `normalizeValue` live in `src/components/SizeSlider/utils.ts` and operate on `ContentColumnSize` keys / `{ cols, percent }` objects rather than bare numbers.
- **Resolved:** Removed duplicated generic `tsc`/`lint` lines; retained `pnpm generate:importmap`.

## `src/components/ui/README.md`

- **Resolved:** `src/components/ui/index.ts` does not exist; components are imported per file (`@/components/ui/<component>`).
- **Resolved:** Confirmed `Button` (`src/components/ui/button.tsx`) appends `'h-auto rounded-none px-8 py-4'` when `size` is not `'icon'` or `'icon-sm'`.
- **Resolved:** Removed duplicated generic verification block.

## `src/endpoints/seed/README.md`

- **Resolved:** `homeStatic.ts` did not exist; corrected to `home-static.ts`.
- **Resolved:** Corrected `seed` signature from `seed(payload)` to `seed({ payload, req })`.
- **Resolved:** Removed duplicated generic verification block.

## `src/Header/README.md`

- **Resolved:** `src/Header/HeaderClient.tsx` did not exist; corrected to `src/Header/Component.client.tsx`.
- **Resolved:** Removed duplicated generic verification block.

## `src/MegaMenu/README.md`

- **Resolved:** `src/MegaMenu/resolveCurrentPage.ts` did not exist; corrected to `src/MegaMenu/utils/resolveCurrentPage.ts`.
- **Resolved:** Corrected false dead-code claim: `PageContext`, `PostContext`, `LegalContext`, `StandaloneContext`, and `PostsIndexContext` are actively imported by `src/MegaMenu/Sections/currentPage.tsx`; only `src/MegaMenu/Sections/contextPreview.tsx` is unimported.
- **Resolved:** Removed duplicated generic verification block.

## `src/Rail/README.md`

- **Resolved:** `hooks/useActiveSection.ts`, `utils/handleSectionScroll.ts`, and `utils/getVisibleSections.ts` did not exist; corrected to `Right/activeSection.tsx`, `Right/sectionScroll.tsx`, and `Right/visibleSections.tsx`.
- **Resolved:** Removed duplicated generic verification block.

## Verified No-Drift / Confirmed Findings

- `src/fields/link.ts`: `linkTypes.map(...)` return value is discarded (confirmed).
- `src/heros/HighImpact/index.tsx` & `src/heros/PostHero/index.tsx`: `useEffect` without dependency array and `id="hero"` inside `RenderHero`'s `<section id="hero">` (confirmed).
- `src/Rail/Right/index.tsx`: missing `'use client'` directive (confirmed).
- `src/Footer/RowLabel.tsx`: imports `Header` instead of `Footer` (confirmed).
- `src/Footer/Nav/index.tsx`: derives navigation from `pagesData`, ignoring footer global `navItems` (confirmed).
- `src/app/(frontend)/posts/page/[pageNumber]/page.tsx`: fetches `limit: 12` while `generateStaticParams` divides by `10` (confirmed).
- `src/app/(payload)/api/ai-test-search/route.ts`: unauthenticated `GET` calling `answerKnowledgeQuery(query)` (confirmed).
- `src/collections/Posts/hooks/populateAuthors.ts`: omits `req` in `payload.findByID` (confirmed).
- `src/collections/AI_Knowledgebase/TestDocments.ts`: typo filename and no `access` config (confirmed).

## Remaining Unaudited / Unresolved Discrepancies

- **Duplicated generic `## Verification` blocks** remain in 20 other module READMEs (`src/access/`, `src/app/`, `src/app/(frontend)/`, `src/app/(payload)/`, `src/blocks/Content/`, `src/blocks/Form/`, `src/collections/`, `src/components/ai-elements/`, `src/components/Contact/`, `src/ContactSocials/`, `src/endpoints/`, `src/fields/`, `src/Footer/`, `src/heros/`, `src/hooks/`, `src/migrations/`, `src/plugins/`, `src/providers/`, `src/README.md`, `src/search/`) — left untouched to avoid unnecessary churn where no functional drift was audited.
- **Not individually line-audited:** `src/blocks/Content/README.md`, `src/blocks/Form/README.md`, `src/components/ai-elements/README.md`, `src/components/Contact/README.md`, `src/providers/README.md`, `src/app/(frontend)/README.md`, `src/app/(payload)/README.md`, and Partition 1 contracts (`src/access/`, `src/collections/`, `src/ContactSocials/`, `src/fields/`, `src/hooks/`, `src/migrations/`, `src/plugins/`, `src/search/`, `scripts/backup/`) passed the automated filename scan without missing local file refs, but their internal function signatures were not all read line-by-line.
