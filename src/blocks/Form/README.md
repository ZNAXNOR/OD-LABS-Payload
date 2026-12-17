# blocks/Form

## Overview

The `formBlock` Payload block (slug: `'formBlock'`) with single and multi-form variants. Uses `react-hook-form` with `shouldUnregister: false` and submits to `/api/form-submissions`.

## Interface

### `src/blocks/Form/config.ts`

```ts
slug: 'formBlock'
// variant: 'single' | 'multi'
```

### `src/blocks/Form/Component.tsx` — `FormBlock`

```tsx
export function FormBlock({ blockData }: { blockData: FormBlockType }): JSX.Element
```

- `useForm({ shouldUnregister: false })` — field values are retained even when fields are conditionally hidden.
- **Multi variant**: uses a `valuesByTab` ref cache to preserve tab-specific field values across tab switches.
- Submits via `POST /api/form-submissions`.
- Fetches `/api/globals/contact-socials` **on mount** (used in success state).

### Field Components (13 leaf types)

| Field | Notes |
|---|---|
| `Checkbox` | Boolean toggle |
| `Country` | 245 entries select |
| `Date` | Text input with `YYYY-MM-DD` pattern |
| `Email` | `type=text` + `pattern` validation (not `type=email`) |
| `Error` | Inline error display |
| `Message` | Static rich text message |
| `Number` | Numeric input |
| `Radio` | Radio group |
| `Select` | Dropdown |
| `State` | 50 US states select |
| `Text` | Single-line text |
| `Textarea` | Multi-line text |
| `Width` | `50` → 2-column, any other value → 1-column |

### `multiForms` validator

Validates that all forms in a multi-form block have distinct IDs — prevents accidental duplication.

## Invariants

- `shouldUnregister: false` — removing this will cause tab-switched fields to lose their values.
- `Email` field uses `type=text` + pattern, not `type=email` — this is intentional for cross-browser consistency but loses native email keyboard on mobile.
- `Width: 50` is the **only** value that triggers a 2-column layout; any other numeric value falls back to 1-column.
- Submission endpoint: `/api/form-submissions` (Payload REST). Do not submit directly to a custom endpoint without updating the form block.

## Side Effects

- `POST /api/form-submissions` on submit.
- Fetches `/api/globals/contact-socials` on component mount.

## Verification

```bash
pnpm exec tsc --noEmit
pnpm lint
pnpm test:int
pnpm test:e2e
```
