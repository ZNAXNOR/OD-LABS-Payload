# components/Media

## Overview

Unified media wrapper that selects between `ImageMedia` and `VideoMedia` based on MIME type.

## Interface

### `src/components/Media/index.tsx` — `Media`

```tsx
export function Media({ resource, ...props }: MediaProps): JSX.Element | null
```

Dispatches:
- `mimeType.includes('video')` → `VideoMedia`
- Otherwise → `ImageMedia`

### `src/components/Media/ImageMedia/index.tsx` — `ImageMedia`

```tsx
'use client'
export function ImageMedia({ resource, ...props }: ImageMediaProps): JSX.Element | null
```

- Uses `next/image`.
- `quality={100}` — always requests full-quality images.
- Calls `getMediaUrl(resource)` to resolve the URL — relative paths are preserved, external paths are prefixed with the server URL.

### `src/components/Media/VideoMedia/index.tsx` — `VideoMedia`

```tsx
'use client'
export function VideoMedia({ resource, ...props }: VideoMediaProps): JSX.Element | null
```

- `autoPlay`, `muted`, `loop` — silent autoplay looping video.
- Returns `null` if `resource` is not a populated object (ID-only reference).
- **URL construction**: builds `src` from `/media/${resource.filename}` — does **not** use `resource.url`.

> [!WARNING]
> `VideoMedia` constructs its `src` from `filename` only: `/media/${resource.filename}`. It ignores `resource.url`. If the media storage path changes (e.g. S3 prefix), `VideoMedia` will produce broken URLs while `ImageMedia` will continue to work.

## Invariants

- `VideoMedia` requires a fully-populated `resource` object (not an ID). Pass `depth >= 1` when fetching pages/posts that contain video media.
- `ImageMedia` `quality={100}` will always request the highest-quality image — consider reducing for performance on image-heavy pages.
- MIME type dispatch: the `'video'` substring check is case-sensitive. Unusual MIME types (e.g. `Video/mp4`) will fall through to `ImageMedia`.

## Side Effects

- `VideoMedia` starts autoplaying video immediately on mount.
