---
title: Backups & Restore
description: Create, download, and restore PostgreSQL backups securely via pg_dump and psql.
slug: 0.13/ops/backups
---

Manage PostgreSQL backups directly from **Settings → Backups** or `/api/backups`:

* `GET /api/backups` — List backup archives
* `POST /api/backups` — Create a new `pg_dump` backup (`0600` file permissions)
* `GET /api/backups/:name` — Download a backup archive
* `POST /api/backups/:name/restore` — Restore a backup via `psql`
* `DELETE /api/backups/:name` — Delete an archive

> **Security:** Credentials are passed to `pg_dump`/`psql` via `PG*` environment variables (never visible in process command lines), and restore rejects dangerous `psql` meta-commands (`\!`).
