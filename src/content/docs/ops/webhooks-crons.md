---
title: "Webhooks & Cron Jobs"
description: "Automate event-driven notifications (Discord, Slack, Telegram, FCM, Generic HTTP) with filter conditions, templates, delivery replay, and scheduled cron jobs."
---

## Webhooks

Trigger outgoing HTTP requests on collection `create`, `update`, or `delete` events in **Settings → Webhooks** (`/_/settings/webhooks`):

- **Providers**: Supports **Discord**, **Slack**, **Telegram Bot**, **Firebase FCM**, and **Generic HTTP** with custom headers, bearer auth token, HMAC-SHA256 signing secret, and automatic retries.
- **Filter Condition (`filter_expr`)**: Optional PocketBase-style condition (e.g. `status = "approved" && priority != "low"`) evaluated against the record before dispatching.
- **Custom Payload Template (`payload_template`)**: Optional JSON body template supporting `{{collection}}`, `{{event}}`, `{{timestamp}}`, and `{{record.field}}` placeholders (automatically JSON-escaped).
- **Delivery History & Replay**:
  - `GET /api/webhooks/:id/logs` — View the latest 50 deliveries (HTTP status, latency, request/response body; retains up to 100 per webhook).
  - `POST /api/webhooks/:id/logs/:logId/replay` — Replay any previous delivery payload on demand.
- Test any webhook live via the **Test** button or `POST /api/webhooks/:id/test`.

## Cron Jobs

Schedule recurring HTTP, SQL, or built-in maintenance jobs using standard 5-field cron expressions (`*/5 * * * *`) in **Settings → Crons** or via `/api/crons`:

- **Editable System Crons**: Built-in `__mbLogsPrune__` and `__mbAutoBackup__` jobs can be toggled on/off and have their schedules updated via `PATCH /api/crons/:id`.
- **Backup Retention (`max_backups`)**: Configure how many latest `microbase_*.sql` backups `__mbAutoBackup__` keeps (default `7`, set `0` to keep all); older files are pruned automatically.
- **Run History**: View the latest 50 execution logs (status, duration, timestamp) via **History** or `GET /api/crons/:id/logs`.

> **SSRF Protection:** Both Webhooks and Cron HTTP targets block loopback, private LAN, and cloud metadata IPs by default. Set `ALLOW_PRIVATE_WEBHOOKS=true` only in trusted local development.
