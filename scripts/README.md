# scripts

## Overview
Operational automation scripts stored outside the Next.js and Payload CMS `src/` runtime for database backup lifecycle management and CI/CD alerting.

## Subdirectories & Boundaries
- backup: [./backup/README.md](./backup/README.md) - Python CLI scripts (`storage.py`, `notify.py`) managing S3 backup retention/selection under `backups/` and sending Resend workflow failure notifications.
