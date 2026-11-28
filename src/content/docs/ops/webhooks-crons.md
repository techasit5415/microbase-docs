---
title: "Webhooks & Cron Jobs"
description: "Automate event-driven notifications (Discord, FCM, Generic HTTP) and scheduled cron jobs with SSRF protection."
---

## Webhooks

Trigger outgoing HTTP requests on collection `create`, `update`, or `delete` events:
- Supports **Discord**, **FCM**, and **Generic Webhook** providers with custom headers, bearer auth token, HMAC secret, and automatic retries.
- Test any webhook live via `POST /api/webhooks/:id/test`.

## Cron Jobs

Schedule recurring HTTP or maintenance jobs using standard 5-field cron expressions (`*/5 * * * *`) in **Settings → Crons** or via `/api/crons`.

> **SSRF Protection:** Both Webhooks and Cron HTTP targets block loopback, private LAN, and cloud metadata IPs by default. Set `ALLOW_PRIVATE_WEBHOOKS=true` only in trusted local development.
