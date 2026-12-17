# backup

## Overview
Python operational utilities under `scripts/backup/` that manage Neon S3-compatible Object Storage backup sets and send Resend failure alerts for GitHub Actions database/media backup and restore workflows.

## Interface
- `[scripts/backup/storage.py:client]` — Builds a `boto3` S3 client configured with `botocore.config.Config(s3={"addressing_style": "path"})` from `AWS_ENDPOINT_URL_S3`, `AWS_REGION`, `AWS_ACCESS_KEY_ID`, and `AWS_SECRET_ACCESS_KEY`.
- `[scripts/backup/storage.py:complete_prefixes]` — Paginates `backups/` with delimiter `/` and returns sorted prefixes containing `manifest.json`.
- `[scripts/backup/storage.py:delete_prefix]` — Paginates all objects under a given prefix and deletes them in batches of up to 1000 keys, returning the deleted object count.
- `[scripts/backup/storage.py:main]` — CLI entrypoint accepting `latest` (prints newest complete backup prefix) or `prune` (deletes complete backup sets older than `BACKUP_RETENTION`, default `10`).
- `[scripts/backup/notify.py:main]` — CLI entrypoint reading GitHub Actions context (`GITHUB_WORKFLOW`, `GITHUB_REPOSITORY`, `GITHUB_RUN_ID`, `GITHUB_RUN_NUMBER`, `GITHUB_SHA`, `GITHUB_REF_NAME`, `GITHUB_SERVER_URL`, `FAILED_STEPS`) and posting a plain-text failure email via `https://api.resend.com/emails` using `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `RESEND_TO_EMAIL`.

## Invariants
- A backup directory under `backups/` is considered complete and eligible for selection or retention counting in `[scripts/backup/storage.py:complete_prefixes]` only when `<prefix>manifest.json` exists (`head_object` succeeds; non-404 errors are re-raised).
- `[scripts/backup/storage.py:main]` enforces `BACKUP_RETENTION >= 1` (default `10`), `AWS_S3_BUCKET` presence, and exact CLI subcommand `latest` or `prune`.
- Retention pruning in `[scripts/backup/storage.py:complete_prefixes]` and `[scripts/backup/storage.py:main]` is scoped strictly to `backups/`, leaving `pre-restore/` safety snapshots and non-backup bucket prefixes untouched.
- `[scripts/backup/storage.py:client]` requires `AWS_ENDPOINT_URL_S3`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, and `AWS_REGION` and forces S3 path-style addressing.
- `[scripts/backup/notify.py:main]` is non-blocking: missing Resend environment variables or HTTP/network errors (`HTTPError`, `URLError`, `TimeoutError`) emit `::warning::` annotations and still exit with status `0` (`sys.exit(main())`).

## Side Effects
- S3 object-storage reads (`list_objects_v2`, `head_object`) in `[scripts/backup/storage.py:complete_prefixes]` and destructive batch object deletions (`delete_objects`) in `[scripts/backup/storage.py:delete_prefix]`.
- Outbound HTTPS `POST` request (20-second timeout) to `https://api.resend.com/emails` in `[scripts/backup/notify.py:main]`.
- Standard output messages consumed by GitHub Actions workflows (printed prefix, deletion summary, or `::warning::` workflow annotations).

## Verification
- Run: `python -m py_compile scripts/backup/storage.py scripts/backup/notify.py`
- Executed operationally in GitHub Actions workflows **Staging Database and Media Backup** and **Restore Latest Database and Media Backup** on the `staging` branch (see `docs/operations/database-backups.md`).
