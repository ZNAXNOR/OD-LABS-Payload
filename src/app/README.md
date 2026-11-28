# app

## Overview

Next.js App Router root. Contains two route groups with separate `html`/`body` trees, plus a root `GlobalError` boundary.

> [!NOTE]
> There is **no `src/app/layout.tsx`**. Both route groups own isolated `html`/`body` elements. The global error boundary (`GlobalError`) is intentionally independent of both groups.

## Interface

### `src/app/global-error.tsx` — `GlobalError`

```tsx
export default function GlobalError({ error, reset }: { error: Error; reset: () => void })
```

- Renders a standalone `<html><body>` — does **not** import `globals.css` or Tailwind.
- Uses **inline styles only**: background `#09090b`, text `#fafafa`, accent `#e94235`.
- Captures to Sentry in production (`process.env.NODE_ENV === 'production'`).

## Subdirectories & Boundaries

| Subdirectory | Purpose |
|---|---|
| [`(frontend)/`](./(frontend)/README.md) | Public-facing Next.js routes, ISR pages, API route handlers |
| [`(payload)/`](./(payload)/README.md) | Payload Admin Panel, AI chat API, REST/GraphQL passthrough |

## Invariants

- `GlobalError` must never import `globals.css`, Tailwind, or any component that does — it must render safely even when the CSS pipeline fails.
- The two route groups (`(frontend)` and `(payload)`) maintain **separate** `html`/`body` trees. Do not add a shared root layout without fully understanding Payload's admin isolation requirements.

## Side Effects

- `GlobalError` calls `Sentry.captureException` in production.

## Verification

```bash
pnpm exec tsc --noEmit
pnpm lint
pnpm build
```
