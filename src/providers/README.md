# providers

## Overview

Client-side React context providers for the frontend application. Establishes the theme, header-theme, tooltip, and mega-menu runtime contexts.

## Interface

### `src/providers/index.tsx` — `Providers`

```tsx
export function Providers({ children }: { children: React.ReactNode }): JSX.Element
```

Provider tree (outer → inner):
```
ThemeProvider
  └── HeaderThemeProvider
        └── TooltipProvider (delayDuration=150)
              └── {children}
```

> [!NOTE]
> `MegaMenuProvider` is **not** in this tree. It is mounted in `LayoutClient` (`src/app/(frontend)/`) separately, so it has access to route information.

### `HeaderThemeProvider` / `useHeaderTheme`

```ts
export function HeaderThemeProvider({ children }): JSX.Element
export function useHeaderTheme(): { headerTheme: Theme | null; setHeaderTheme: (t: Theme | null) => void }
```

Initial state: `headerTheme = null`. Hero components call `setHeaderTheme('od-dark')` to override the header appearance when overlaid on dark imagery.

### `MegaMenuProvider` / `useMegaMenu`

```ts
export function MegaMenuProvider({ children }): JSX.Element
export function useMegaMenu(): MegaMenuContextType
```

Mounted in `LayoutClient`, not in `Providers`. Manages open/close state and `activeCategory`.

### `MegaMenuRuntimeError`

```ts
export type MegaMenuRuntimeError = '404' | '500' | '503' | 'ERR'
```

Codes set on the context when the current route is an error page.

## Subdirectories & Boundaries

| Subdirectory | Purpose |
|---|---|
| [`Theme/`](./Theme/README.md) | Four-preset theme system, `InitTheme` blocking script, `ThemeSelector` UI |

## Invariants

- `HeaderThemeProvider` initial `headerTheme` is `null` — components must handle `null` (renders with global theme).
- `MegaMenuProvider` must be a descendant of `HeaderThemeProvider` (it calls `useHeaderTheme`).
- `TooltipProvider` delay is 150 ms — do not change without design review.

## Side Effects

- `ThemeProvider` reads/writes `localStorage`.
- `MegaMenuProvider` maintains route-dependent open state.

## Verification

```bash
pnpm exec tsc --noEmit
pnpm lint
```
