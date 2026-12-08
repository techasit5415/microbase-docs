---
title: "Batch API"
description: "Execute multiple create, update, and delete operations atomically in a single HTTP request."
---

Use `POST /api/batch` to group multiple record mutations into a single transactional HTTP request.

```bash
curl -X POST http://localhost:3000/api/batch \
  -H "Authorization: Bearer <JWT>" \
  -H "Content-Type: application/json" \
  -d '{
    "requests": [
      { "method": "POST", "url": "/api/collections/posts/records", "body": { "title": "First" } },
      { "method": "PATCH", "url": "/api/collections/posts/records/123", "body": { "published": true } }
    ]
  }'
```

## Guardrails (`v0.14.0+`)

- Sub-requests are strictly restricted to `/api/...` paths (no path traversal, no external URLs, and no nested `/api/batch`).
- Respects `batch.max_requests` (default `50`, max `200`) and `batch.timeout` (seconds) configured in **Settings → Application**.
- Client IP (`RemoteAddr` / Trusted Proxy) and authentication context are preserved on every sub-request, so per-route rate limits apply accurately to each sub-request.
