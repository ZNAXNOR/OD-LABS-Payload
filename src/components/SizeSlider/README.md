# components/SizeSlider

## Overview

Custom Payload Admin `select`-replacement field that renders an interactive slider for choosing content column sizes. Maps canonical snap points to column-span integers.

## Interface

### `src/components/SizeSlider/utils.ts`

```ts
export type ContentColumnSize = 'zero' | 'oneThird' | 'half' | 'twoThirds' | 'full'

export const CANONICAL_POINTS: Record<ContentColumnSize, { cols: number; percent: number }> = {
  zero: { cols: 0, percent: 0 },
  oneThird: { cols: 3, percent: (3 / 12) * 100 },
  half: { cols: 6, percent: 50 },
  twoThirds: { cols: 9, percent: (9 / 12) * 100 },
  full: { cols: 12, percent: 100 },
}

export function getVisiblePoints(config?: ContentColumnSizeConfig): ContentColumnSize[]
export function findNearestVisiblePoint(targetCols: number, visiblePoints: ContentColumnSize[]): ContentColumnSize | null
export function normalizeValue(
  value: ContentColumnSize | null | undefined,
  visiblePoints: ContentColumnSize[],
): ContentColumnSize | null
```

`getVisiblePoints` filters `ALL_CANONICAL_KEYS` by `snapPoints` and `[min, max]` column bounds. `normalizeValue` snaps any invalid/missing value to the nearest visible canonical key.

### `src/components/SizeSlider/SizeSliderField.tsx` — `SizeSliderField`

```tsx
// Registered as a custom Payload Admin field component
export function SizeSliderField(props: SizeSliderFieldProps): JSX.Element
```

- Keyboard navigation: `ArrowLeft`/`ArrowRight` step between canonical points; `Home`/`End` jump to min/max.
- Resolves `ContentColumnSizeConfig` from (in priority order):
  1. `props.fieldProps`
  2. `field.admin.custom`
  3. `field.admin.componentsProps`

### Styling

- SCSS imports `@payloadcms/ui/scss` and uses Payload Admin CSS variables (`--theme-*`).
- **Tightly coupled to Payload Admin theme** — will not render correctly outside the Admin Panel.

## Invariants

- `CANONICAL_POINTS.zero = 0` → callers (e.g. `ContentBlock`) receive `0` and must handle it explicitly (typically by hiding the column).
- `normalizeValue` always returns a value from `CANONICAL_POINTS` — never an arbitrary integer.
- `ContentColumnSizeConfig` resolution order matters: `fieldProps` > `custom` > `componentsProps`.

## Side Effects

- Keyboard event listeners attached in `SizeSliderField`.
- SCSS coupled to Payload Admin CSS variables.

## Verification

```bash
pnpm generate:importmap   # required after registering this as a custom field component
```
