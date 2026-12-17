# email

## Overview

Minimal server-side HTML email wrapper shared by Payload authentication and form-submission emails. Produces inline-styled HTML strings passed to Resend.

## Interface

### `src/email/template.ts`

```ts
export function escapeHtml(value: string): string
export function wrapEmailHtml({ title, bodyHtml }: WrapEmailHtmlOptions): string
```

`escapeHtml` escapes five HTML entities: `&` → `&amp;`, `<` → `&lt;`, `>` → `&gt;`, `"` → `&quot;`, `'` → `&#39;`.

`wrapEmailHtml` escapes `title` via `escapeHtml`, and inserts `bodyHtml` **verbatim** into the layout table.

> [!CAUTION]
> `bodyHtml` is inserted without escaping. Never pass unsanitized user input as `bodyHtml`.

## Invariants

- `escapeHtml` covers only the 5 basic HTML entities; it is not a general HTML sanitizer.
- `RESEND_API_KEY` is consumed by `resendAdapter` in `src/payload.config.ts`, not this module.

## Side Effects

None — pure string transformations.
