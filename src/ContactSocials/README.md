# ContactSocials

## Overview
Payload CMS Global configuration (`contact-socials`) managing public contact actions (email, booking links, internal pages) and personal/company social links, paired with Next.js Data Cache invalidation on update.

## Interface
- `[src/ContactSocials/config.ts:ContactSocials]` — `GlobalConfig` (`slug: 'contact-socials'`, `label: 'Contact'`); `read: () => true`, `update: authenticated`; defines `contactActions` (`link({ appearances: false })`, `description`, `enabled` with default email and Cal.com actions) and `socialLinks` (`profile` `'omkar-dalvi' | 'od-labs'`, `platform` select, `url`, `enabled`).
- Subdirectory `hooks/` (no child `README.md`): `[src/ContactSocials/hooks/revalidateContactSocials.ts:revalidateContactSocials]` — `GlobalAfterChangeHook` invalidating Next.js cache tag `'global_contact-socials'`.

## Invariants
- Frontend consumers caching this global must tag fetches with `'global_contact-socials'` to match `[src/ContactSocials/hooks/revalidateContactSocials.ts:revalidateContactSocials]`.
- Out-of-band scripts mutating `contact-socials` outside Next.js must set `context.disableRevalidate = true` so `revalidateTag` is skipped.
- Link actions inside `contactActions` invoke `[src/fields/link.ts:link]` with `{ appearances: false }`, omitting the `appearance` selector.

## Side Effects
- Calls `payload.logger.info('Revalidating contact socials')` and `revalidateTag('global_contact-socials', 'max')` in `[src/ContactSocials/hooks/revalidateContactSocials.ts:revalidateContactSocials]`.

## Verification
- Run: `pnpm exec tsc --noEmit`
- Run: `pnpm lint`
- Run: `pnpm test:int` (requires `.env` and PostgreSQL database connectivity per `vitest.config.mts` and `vitest.setup.ts`)
