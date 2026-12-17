# providers/Theme

## Overview

Client-side theme system managing four presets (`od-dark`, `od-light`, `od-dark-contrast`, `od-light-contrast`), preference persistence, and a pre-hydration theme script.

## Interface

| Export / Module | Location | Responsibility |
|---|---|---|
| `Theme`, `ThemePreference`, `ThemeContextType`, `themeIsValid` | `types.ts` | Theme types and runtime guard |
| `themeLocalStorageKey` (`'payload-theme'`), `defaultTheme` (`'od-light'`), `getImplicitPreference` | `shared.ts` | Storage key, default, and `prefers-color-scheme` fallback (standard presets only) |
| `ThemeProvider`, `useTheme` | `index.tsx` | React context provider and hook |
| `InitTheme` | `InitTheme/` | Blocking `beforeInteractive` script reading `localStorage['payload-theme']` and setting `data-theme` |
| `ThemeSelector` | `ThemeSelector/` | Two-stage radiogroup UI (System/Light/Dark + Standard/High contrast) |

## Invariants

- **Four valid themes:** `od-dark`, `od-light`, `od-dark-contrast`, `od-light-contrast`.
- **`InitTheme` sync:** Any hardcoded theme list in `InitTheme/` must stay synchronized with `types.ts`.
- **Auto → standard only:** `getImplicitPreference` never selects a high-contrast preset automatically.

## Side Effects

- Reads/writes `localStorage['payload-theme']` and mutates `document.documentElement.dataset.theme`.
