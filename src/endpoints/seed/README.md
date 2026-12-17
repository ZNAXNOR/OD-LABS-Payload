# endpoints/seed

## Overview

One-shot **destructive** database seed endpoint. Clears all content and repopulates with demo data. Protected by Payload authentication — only authenticated admin users may POST.

## Interface

### `src/endpoints/seed/index.ts` — `seed()`

```ts
export const seed = async ({
  payload,
  req,
}: {
  payload: Payload
  req: PayloadRequest
}): Promise<void>
```

**Destruction order:**
1. Deletes all `categories`
2. Deletes all `media`
3. Deletes all `pages`
4. Deletes all `posts`
5. Deletes all `forms`
6. Deletes all `form-submissions`
7. Deletes all `search` documents
8. Clears `header` and `footer` global `navItems`
9. Deletes the user `demo-author@example.com`

**Recreation order:**
1. Creates demo author user
2. Creates categories
3. Fetches 4 `.webp` images from GitHub (network required)
4. Creates media records
5. Creates pages (home, about, etc.) sequentially
6. Creates posts sequentially
7. Creates forms
8. Updates header/footer globals

### `src/endpoints/seed/home-static.ts`

```ts
export const homeStatic: Partial<Page>
```

Schema-compatible Pages document used as a fallback when the live home page has not been seeded. Must stay in sync with the `pages` collection schema.

## Invariants

- **Destructive**: All collections above are wiped before repopulation. Never run against production data.
- **Sequential**: Posts are created one-by-one (not bulk). Creation order determines slug uniqueness.
- **Network dependency**: Fetches 4 `.webp` files from `raw.githubusercontent.com`. Seed will fail in network-restricted environments.
- **Auth required**: The HTTP endpoint wraps `seed()` with Payload auth check; `maxDuration=60` on the route.

## Side Effects

- Permanently deletes all documents in the listed collections.
- Creates new documents (categories, media, pages, posts, forms, users).
- Makes outbound HTTP requests to GitHub for image assets.
- Resets header and footer globals.
