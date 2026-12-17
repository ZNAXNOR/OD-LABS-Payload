# OD LABS — Google Stitch Design Workspace

This directory connects the **OD-LABS-Payload** frontend (`Next.js` + `PayloadCMS` + `Tailwind CSS v4`) to **Google Stitch** for visual redesign and prototyping.

- **Stitch Project**: [OD LABS (`6548102833818123526`)](https://stitch.withgoogle.com/projects/6548102833818123526)
- **Design System Asset**: `assets/e148892398a34f1a959eb3d6896c2b65` (sourced from [`DESIGN.md`](./DESIGN.md))
- **Canonical Screen Manifest**: [`metadata.json`](./metadata.json)

---

## Directory Contents

| File | Tracked in Git | Purpose |
| :--- | :--- | :--- |
| [`DESIGN.md`](./DESIGN.md) | Yes | Unified design system tokens (4 themes, typography, spacing, component rules) |
| [`metadata.json`](./metadata.json) | Yes | Canonical mapping of Stitch project, design system, and screen IDs |
| [`README.md`](./README.md) | Yes | Self-documenting guide for this Stitch workspace |
| `*.html` (12 files) | No (`.gitignore`) | Self-contained static HTML snapshots uploaded to Stitch |

---

## Screen-to-Source Mapping (12 Canonical Screens)

### Pages (9 Routes)

| Stitch Screen | Stitch ID | Local Snapshot | Next.js / Payload Source |
| :--- | :--- | :--- | :--- |
| `/` | `9597374448403089960` | `home-light.html` | `src/app/(frontend)/page.tsx` |
| `/ai` | `4939699497953997733` | `ai-light.html` | `src/app/(frontend)/[slug]/page.tsx` (`pages` slug: `ai`) |
| `/booking` | `16874841570264994415` | `booking-light.html` | `src/app/(frontend)/[slug]/page.tsx` (`pages` slug: `booking`) |
| `/contact` | `15686575784715110785` | `contact-light.html` | `src/app/(frontend)/[slug]/page.tsx` (`pages` slug: `contact`) |
| `/posts` | `10165248278634370491` | `posts-light.html` | `src/app/(frontend)/posts/page.tsx` |
| `/posts/[slug]` | `13964571991913951725` | `post-detail-light.html` | `src/app/(frontend)/posts/[slug]/page.tsx` |
| `/search` | `7242910845504860422` | `search-light.html` | `src/app/(frontend)/search/page.tsx` |
| `/sitemap` | `1969374104607034679` | `sitemap-light.html` | `src/app/(frontend)/sitemap/page.tsx` |
| `/privacy-policy` | `10933762321147168655` | `legal-light.html` | `src/app/(frontend)/[slug]/page.tsx` (`legal-pages` slug: `privacy-policy`) |

### Siderail Overlays (3 Visual States)

| Stitch Screen | Stitch ID | Local Snapshot | Source Component |
| :--- | :--- | :--- | :--- |
| `MegaMenu Open` | `10050616245753167208` | `megamenu-light.html` | `src/MegaMenu/` (triggered by `src/Rail/Right/index.tsx`) |
| `Display Settings: Appearance` | `17869211876612223522` | `appearance-modal-light.html` | `src/components/AppearanceControls/index.tsx` (triggered by `src/Rail/Left/index.tsx`) |
| `Display Settings: Reading` | `5843669903802861010` | `reading-modal-light.html` | `src/components/AppearanceControls/index.tsx` (`#display-tab-reading`) |

> **Why are the 3 overlays separate in Stitch?**
> In the Next.js app (`src/app/(frontend)/LayoutClient.tsx`), `MegaMenu` (`ssr: false`) and the Radix `<Dialog>` in `AppearanceControls` are conditionally mounted only when clicked. Because Stitch renders static HTML without executing `<script>` tags, capturing their open states as dedicated screens lets you visually edit them and wire them in Stitch Prototype mode.

---

## How Themes Work

All 4 site themes are defined via CSS custom properties in `src/app/(frontend)/globals.css` and documented in [`DESIGN.md`](./DESIGN.md):
- `od-light` (`:root`)
- `od-dark` (`[data-theme='od-dark']`)
- `od-light-contrast` (`[data-theme='od-light-contrast']`)
- `od-dark-contrast` (`[data-theme='od-dark-contrast']`)

Each `.html` snapshot already contains all 4 theme CSS blocks inlined; `od-light` is used as the single canonical baseline on the Stitch canvas to avoid editing duplicate copies of every page.

---

## Re-Capturing & Re-Uploading a Screen

1. Start the Next.js dev server (`pnpm dev` on `http://localhost:3000`).
2. Capture a route with `stitch::extract-static-html` (`snapshot.ts`, `--wait 3000`).
3. Upload to Stitch with `stitch::upload-to-stitch` (`upload_to_stitch.py`, `--project-id 6548102833818123526`).
