# collections

## Overview
Payload CMS collection definitions and collection-specific lifecycle hooks registered in `src/payload.config.ts`, covering editorial pages, blog posts, legal documents, media assets, hierarchical categories, authenticated admin users, and AI vectorization test documents.

## Interface
- `[src/collections/Categories.ts:Categories]` — `CollectionConfig` (`slug: 'categories'`, `useAsTitle: 'title'`); `read: anyone`, `create/update/delete: authenticated`; fields `title` and `slugField({ position: undefined })` (extended with nested hierarchy via `nestedDocsPlugin`).
- `[src/collections/Media.ts:Media]` — `CollectionConfig` (`slug: 'media'`, `folders: true`); `read: anyone`, `create/update/delete: authenticated`; fields `alt` and Lexical `caption`; upload config targeting `../../public/media` with `focalPoint: true`, WebP conversion (`quality: 82`), and 7 `imageSizes` (`thumbnail`, `square`, `small`, `medium`, `large`, `xlarge`, `og`).
- Subdirectory `AI_Knowledgebase/` (no child `README.md`): `[src/collections/AI_Knowledgebase/TestDocments.ts:TestDocuments]` (`slug: 'test-documents'`, `useAsTitle: 'title'`, required `title` and `content` fields; omits explicit `access` config).
- Subdirectory `Comments/` (no child `README.md`): empty legacy directory containing no source files.
- Subdirectory `LegalPages/` (no child `README.md`): `[src/collections/LegalPages/index.ts:LegalPages]` (`slug: 'legal-pages'`, `admin.group: 'Content'`, drafts/autosave/scheduled publish, `unique: true` `documentType`, `contentMode` `'richText' | 'externalEmbed'` with `cookiebot`/`usercentrics`/`custom` presets, `meta` SEO fields with `excludeFromIndex` default `true`, sidebar UI `scriptPreview`, and `slugField()`) plus `[src/collections/LegalPages/hooks/revalidateLegalPage.ts:revalidateLegalPage]` and `[src/collections/LegalPages/hooks/revalidateLegalPage.ts:revalidateDelete]`.
- Subdirectory `Pages/` (no child `README.md`): `[src/collections/Pages/index.ts:Pages]` (`slug: 'pages'`, drafts/autosave/scheduled publish, `hero`, `layout` blocks `[CallToAction, Content, MediaBlock, Archive, FormBlock, AIBlock, CalBooking]`, `meta` SEO fields with `excludeFromIndex` default `false`, `publishedAt`, `slugField()`, `beforeChange: [populatePublishedAt]`) plus `[src/collections/Pages/hooks/revalidatePage.ts:revalidatePage]` and `[src/collections/Pages/hooks/revalidatePage.ts:revalidateDelete]`.
- Subdirectory `Posts/` (no child `README.md`): `[src/collections/Posts/index.ts:Posts]` (`slug: 'posts'`, drafts/autosave/scheduled publish, `heroImage`, `content` Lexical editor with `Banner`/`Code`/`MediaBlock` blocks, `relatedPosts`, `categories`, `meta` SEO fields with `excludeFromIndex` default `false`, `publishedAt` with inline `beforeChange`, `authors`, read-only `populatedAuthors`, `slugField()`) plus `[src/collections/Posts/hooks/populateAuthors.ts:populateAuthors]`, `[src/collections/Posts/hooks/revalidatePost.ts:revalidatePost]`, and `[src/collections/Posts/hooks/revalidatePost.ts:revalidateDelete]`.
- Subdirectory `Users/` (no child `README.md`): `[src/collections/Users/index.ts:Users]` (`slug: 'users'`, `auth` with custom `forgotPassword` HTML template via `wrapEmailHtml`/`escapeHtml` and `getServerSideURL()`, `admin/create/delete/read/update: authenticated`, `name` field, `timestamps: true`).

## Invariants
- Root slug routing: `[src/collections/Pages/hooks/revalidatePage.ts:revalidatePage]` maps `'home'` to `'/'` and other slugs to `/${slug}`, while `[src/collections/LegalPages/hooks/revalidateLegalPage.ts:revalidateLegalPage]` also maps slugs to `/${slug}`; slugs must remain unique across `pages` and `legal-pages`.
- Legal page uniqueness & embed safety: `[src/collections/LegalPages/index.ts:LegalPages]` enforces `unique: true` on `documentType` (used by form privacy policy selection) and validates `embed.scripts[].src` as `https:` URLs while rejecting `on*` event handler attributes and invalid HTML attribute names.
- User privacy isolation: `[src/collections/Users/index.ts:Users]` requires `authenticated` for all access; public post reads rely on `[src/collections/Posts/hooks/populateAuthors.ts:populateAuthors]` using Local API (`payload.findByID` without `user`/`overrideAccess: false`) to expose only `{ id, name }` via `populatedAuthors` (`access.update: () => false`).
- Cache revalidation suppression: callers executing document mutations outside a Next.js runtime context must set `context.disableRevalidate = true` to bypass `next/cache` calls in `revalidatePage`, `revalidateLegalPage`, `revalidatePost`, and their `revalidateDelete` hooks.
- Draft workflow coupling: `Pages`, `Posts`, and `LegalPages` rely on `versions.drafts` for `authenticatedOrPublished` (`_status: { equals: 'published' }`) and publish-transition revalidation logic.

## Side Effects
- Next.js cache invalidation via `revalidatePath` and `revalidateTag(..., { expire: 0 })` (tags `pages`, `pages-navigation`, `pages-sitemap`, `legal-pages`, `legal-pages-navigation`, `legal-pages-sitemap`, `posts`, `posts-navigation`, `posts-sitemap`, plus `/sitemap` and `/posts` paths) in `[src/collections/Pages/hooks/revalidatePage.ts:revalidatePage]`, `[src/collections/LegalPages/hooks/revalidateLegalPage.ts:revalidateLegalPage]`, `[src/collections/Posts/hooks/revalidatePost.ts:revalidatePost]`, and their `revalidateDelete` hooks.
- Local filesystem writes and `sharp` WebP transcoding into `public/media` from `[src/collections/Media.ts:Media]` (and S3 object storage uploads when `AWS_S3_BUCKET` is configured in `src/plugins/index.ts`).
- Database `users` lookups in `[src/collections/Posts/hooks/populateAuthors.ts:populateAuthors]` (note: `payload.findByID` omits `req`).
- Password-reset HTML generation in `[src/collections/Users/index.ts:Users]` dispatched via the configured Resend adapter.

## Verification
- Run: `pnpm exec tsc --noEmit`
- Run: `pnpm lint`
- Run: `pnpm test:int` (requires `.env` and PostgreSQL database connectivity per `vitest.config.mts` and `vitest.setup.ts`)
