---
title: "Realtime (SSE)"
description: "Subscribe to live create, update, and delete events over Server-Sent Events (SSE)."
---

Microbase broadcasts record changes over **Server-Sent Events (SSE)** at `/api/realtime`.

## Connection Flow

1. Open an `EventSource` to `/api/realtime` (or `/api/realtime?token=<JWT>` for authenticated subscriptions).
2. Receive the initial `PB_CONNECT` event containing your `clientId`.
3. Subscribe to collections or individual records via `POST /api/realtime`:

```bash
curl -X POST http://localhost:3000/api/realtime \
  -H "Authorization: Bearer <JWT>" \
  -H "Content-Type: application/json" \
  -d '{
    "clientId": "<CLIENT_ID>",
    "subscriptions": ["posts", "posts/RECORD_ID"]
  }'
```

## Limits & Protection (`v0.14.0+`)

- Max **20 concurrent SSE connections per IP** and **1,000 global connections** to protect against connection exhaustion.
- Every delivered event is evaluated against the subscriber's collection `view` API rule, with hidden fields and `password_hash`/`token_key` stripped automatically.
- Active authenticated SSE streams continuously re-verify session validity (`token_key`) and JWT expiry on heartbeats and before event delivery — rotating a user's password or deleting their account terminates open SSE streams immediately.
