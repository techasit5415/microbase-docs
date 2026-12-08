---
title: "Files Storage (Local & S3)"
description: "Store uploaded files locally or hot-swap to AWS S3, Cloudflare R2, or MinIO with thumbnails and short-lived file tokens."
---

Microbase stores uploaded files on local disk (`DATA_DIR=./storage`) by default and supports hot-swapping to any **S3-compatible** storage (AWS S3, Cloudflare R2, MinIO).

## Configuring S3 via `microbase.conf`

```dotenv
S3_ENABLED=true
S3_ENDPOINT=https://<account>.r2.cloudflarestorage.com
S3_BUCKET=microbase-files
S3_REGION=auto
S3_ACCESS_KEY=your-access-key
S3_SECRET_KEY=your-secret-key
S3_FORCE_PATH_STYLE=true
```

## Thumbnails, File Tokens & BOLA Protection (`v0.14.0+`)

- Request resized thumbnails on the fly: `GET /api/files/:collection/:recordId/:filename?thumb=300x300` (or `GET /api/files/:filename?thumb=300x300`) — restricted to safe preset dimensions (`32..1024`) to prevent image-bomb DoS.
- **Record-Level Access Control**: When a file is attached to a collection record, Microbase automatically enforces that record's `view` API rule before streaming the file (preventing cross-user BOLA/IDOR file downloads).
- For `<img>` / `<video>` tags or direct downloads, request a 2-minute session-bound token via `POST /api/files/token` and pass `?token=<FILE_TOKEN>`. File tokens are immediately invalidated if the user's session is revoked or their account is deleted.
