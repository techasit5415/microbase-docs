---
title: Webhooks & Cron Jobs
description: Automate event-driven notifications (Discord, Slack, Telegram, FCM,
  HTTP) with filters, templates, and replay logs, plus HTTP/SQL/Email cron jobs.
slug: 0.12/ops/webhooks-crons
---

## Webhooks

Trigger outgoing HTTP requests on collection `create`, `update`, or `delete` events in **Settings → Webhooks** (`/api/webhooks`):

* **Providers**: **Discord**, **Slack**, **Telegram**, **Firebase FCM**, and **Generic HTTP Webhook**.
* **Full Edit Support (`PUT /api/webhooks/:id`)**: Edit existing webhooks in place without deleting and recreating (blank secret/token preserves existing encrypted values).
* **Collection Selector & FilterAutocomplete**: Pick from real collections (or `*` for all) and write optional filter conditions (`status = "approved" && total >= 100`) with field autocomplete and syntax highlighting.
* **Template Presets**: 1-click presets for Discord, Slack, Telegram, and JSON (`{{collection}}`, `{{event}}`, `{{record.<field>}}`).
* **Delivery History & Replay**: Inspect the latest 50 deliveries (`GET /api/webhooks/:id/logs`) and replay failed deliveries (`POST /api/webhooks/:id/logs/:logId/replay`).
* **HMAC & Retries**: Optional `X-Microbase-Signature` (`HMAC-SHA256`), custom headers JSON, and 1–5 automatic retries.

## Cron Jobs

Schedule recurring jobs using standard 5-field cron expressions (`*/5 * * * *`) in **Settings → Crons** (`/api/crons`), with live **human-readable schedule & next run time** previews:

* **HTTP Request / Webhook**: Supports `GET/POST/PUT/DELETE`, JSON payload, **Custom Headers JSON**, and encrypted **Bearer Token** (`Authorization: Bearer ...`).
* **SQL Query (PostgreSQL)**: Run scheduled SQL maintenance or rollup queries.
* **Email (SMTP)**: Send scheduled email reports/alerts (`target` = comma-separated recipients, `payload` = `{"subject":"...","body":"..."}`) using your configured Mail Settings SMTP.
* **Editable System Crons & Run History**: Customize schedules for `__mbLogsPrune__` and `__mbAutoBackup__` (with `max_backups` retention) and inspect the latest 50 runs (`GET /api/crons/:id/logs`).

> **SSRF Protection:** Both Webhooks and Cron HTTP targets block loopback, private LAN, and cloud metadata IPs by default. Set `ALLOW_PRIVATE_WEBHOOKS=true` only in trusted local development.
