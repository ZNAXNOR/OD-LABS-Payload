# components

## Overview

Shared React component library spanning Server Components and `'use client'` interactive modules.

## Root-Level Components

Only four component files live directly in `src/components/`:

| Component | File | Type | Responsibility |
|---|---|---|---|
| `ExternalEmbed` | `ExternalEmbed.tsx` | Server | Restricts embed `src` to `https:` and strips `on*` attributes |
| `Eyebrow` | `Eyebrow.tsx` | Server | Returns `null` if empty; prepends `'NN —'` section prefix |
| `ServiceStatus` | `ServiceStatus.tsx` | Client | Polls `/api/service-status` (5-min TTL) |
| `TextType` | `TextType.tsx` | Client | GSAP + `IntersectionObserver` typing animation |

## Subdirectories & Boundaries

### Documented Module Contracts

| Subdirectory | Purpose |
|---|---|
| [`AI/`](./AI/README.md) | Full-screen AI chat interface (`AIInterface`, `useAIInterface`, `Composer`, etc.) |
| [`ai-elements/`](./ai-elements/README.md) | Low-level AI UI primitives (`Conversation`, `Message`, `PromptInput`, `Sources`, `Suggestion`) |
| [`Contact/`](./Contact/README.md) | `ContactActions` (clipboard copy, `mailto:`), `SocialLinks`, format utils |
| [`Media/`](./Media/README.md) | `Media` wrapper — `ImageMedia` (`next/image`) and `VideoMedia` (autoplay) |
| [`SizeSlider/`](./SizeSlider/README.md) | Custom Payload Admin column-size slider field |
| [`ui/`](./ui/README.md) | 22 shadcn/Radix primitives (`Button`, `Dialog`, `Pagination`, etc.) |

### Additional Component Subdirectories

| Subdirectory | Purpose |
|---|---|
| `AdminBar/` | Payload admin bar overlay on frontend |
| `AppearanceControls/` | Reading size/width controls (`localStorage['od-reading-preferences']`, `data-readingSize` / `data-readingWidth`) |
| `BeforeDashboard/` | Payload Admin dashboard welcome widget & `SeedButton` (`POST /next/seed`) |
| `BeforeLogin/` | Payload Admin login screen greeting |
| `Blog/` | Empty legacy directory (no files) |
| `Card/` | Post/search result card |
| `CollectionArchive/` | Grid wrapper for post cards |
| `ErrorCard/` | Error state display card |
| `LegalContent/`, `LegalPageLinks/`, `LegalScriptPreview/` | Legal page rendering, navigation links, and script preview |
| `Link/` | `CMSLink` — returns `null` when no resolved `href`; bracket styling for `default`/`outline` |
| `LivePreviewListener/` | Payload live-preview refresh listener |
| `Logo/` | `Logo` and `SquareLogo` (paired `.odl-logo-light` / `.odl-logo-dark` images) |
| `PageRange/` | Pagination item range label |
| `Pagination/` | Page number navigation controls |
| `PayloadRedirects/` | Server redirect handler; calls `notFound()` unless `disableNotFound` is set |
| `ReportIssue/` | GitHub issue reporting trigger |
| `RichText/` | Lexical rich-text renderer with `textStateConfig` and inline block support |

## Invariants

- `ExternalEmbed` enforces `https:` only — do not relax without security review.
- `PayloadRedirects` calls `notFound()` by default — pass `disableNotFound` when used in layouts.
- `Logo` renders paired `.odl-logo-light` and `.odl-logo-dark` elements for CSS theme switching.
