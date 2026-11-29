---
title: Batch API
description: Execute multiple create, update, and delete operations atomically
  in a single HTTP request.
slug: 0.12/data/batch-api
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

## Guardrails

* Sub-requests are strictly restricted to `/api/collections/...` paths (no path traversal, no nested `/api/batch`).
* Client IP and authentication context are preserved accurately on every sub-request.
