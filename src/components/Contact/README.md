# components/Contact

## Overview

Contact action links (email, phone, social) and social media icon links. All `'use client'` components.

## Interface

### `src/components/Contact/ContactActions.tsx` — `ContactActions`

```tsx
'use client'
export function ContactActions({ actions }: { actions: ContactAction[] }): JSX.Element
```

- Renders a list of contact action links (email, phone, etc.).
- **Email copy**: clicking an email action copies the address to the clipboard with a 1 800 ms visual timeout before resetting.
- Uses `mailto:` href for direct email links.

### `src/components/Contact/SocialLinks.tsx` — `SocialLinks`

```tsx
'use client'
export function SocialLinks({ socials }: { socials: SocialLink[] }): JSX.Element
```

Platform → icon mapping. Special display label rules:

| Platform | Displayed as |
|---|---|
| `od-labs` | `'OD LABS'` |
| Any other | `'Omkar Dalvi'` |

### `src/components/Contact/utils.ts`

```ts
export function formatContactActions(raw: ContactSocialsData): ContactAction[]
export function formatSocialLinks(raw: ContactSocialsData): SocialLink[]
export function getActionHref(action: RawAction): string
```

- `formatContactActions`: excludes entries where `enabled === false` or `href === '#'`.
- `getActionHref`: prepends `/#/` prefix when `relationTo !== 'pages'` (internal non-page links).

## Invariants

- `formatContactActions` silently drops actions with `enabled: false` or `href: '#'` — do not rely on these appearing in the output.
- `getActionHref` behaviour diverges for non-`pages` relations — verify href output when adding new `relationTo` types.
- 1 800 ms clipboard reset timeout in `ContactActions` — do not shorten without UX review.

## Side Effects

- `ContactActions` reads from and writes to the clipboard (`navigator.clipboard.writeText`).
- 1 800 ms `setTimeout` on clipboard copy.

## Verification

```bash
pnpm exec tsc --noEmit
pnpm lint
```
