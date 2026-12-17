# components/ui

## Overview

22 shadcn/ui + Radix UI primitive components. All are `'use client'` components.

> [!NOTE]
> These are low-level UI primitives. For project-specific composed components, see the parent `../README.md`.

## Interface

All components are exported directly from their individual files in `src/components/ui/<component>.tsx` (no barrel `index.ts`).

### Notable Deviations from Standard shadcn/ui

| Component | Deviation |
|---|---|
| `Button` | Appends `'h-auto rounded-none px-8 py-4'` **unconditionally** when `size` is not `'icon'` or `'icon-sm'`. This overrides any size-based padding from the standard shadcn Button. |
| `Dialog` | Has a custom `showCloseButton` prop to control visibility of the built-in close button. |
| `Pagination` | Renders `<button>` elements instead of `<a>` tags — no native link semantics or keyboard navigation to external URLs. |

## Invariants

- **`Button` padding override**: The `h-auto rounded-none px-8 py-4` classes are always appended for non-icon sizes. Do not override these via `className` without understanding the cascade — `tailwind-merge` via `cn()` will apply the last definition.
- All 22 components require `'use client'` — never import them into Server Components.
- `Dialog.showCloseButton` defaults to `true` — pass `showCloseButton={false}` to hide the ✕ button.

> [!TIP]
> When adding a new shadcn component, run `pnpm dlx shadcn@latest add <component>` and review the generated output for deviations before committing.
