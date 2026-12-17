# lib

## Overview

Third-party service client wrappers. Currently contains the Uptime Kuma status polling client.

## Interface

### `src/lib/uptime-kuma.ts`

```ts
export type ServiceStatus = 'operational' | 'degraded' | 'outage' | 'unknown'

export interface UptimeKumaStatus {
  status: ServiceStatus
  label: string
  checkedAt: string
}

export async function getUptimeKumaStatus(): Promise<UptimeKumaStatus>
```

**Caching & Timeout Behaviour:**
- `SERVER_CACHE_TTL_MS = 5 * 60 * 1000` (5 minutes), stored in module-level `cachedStatus`.
- Single-flight: `inFlightStatusPromise` deduplicates concurrent refreshes on cache miss.
- Outbound fetches use `cache: 'no-store'` and `AbortSignal.timeout(5_000)` (5 seconds).
- If `UPTIME_KUMA_STATUS_API_URL` is unset or invalid, returns `{ status: 'unknown', label: 'Status currently unavailable', checkedAt }`.

## Invariants

- `UPTIME_KUMA_STATUS_API_URL` must match `/api/status-page/<slug>` to resolve status; otherwise falls back to `'unknown'`.
- Cache and single-flight state are per-process and reset on cold starts.

## Side Effects

- Outbound HTTP GET requests to `UPTIME_KUMA_STATUS_API_URL` endpoints.
- Mutates module-level `cachedStatus` and `inFlightStatusPromise`.
