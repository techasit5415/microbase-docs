---
title: "Batch API"
description: "รวมหลายคำสั่ง create, update และ delete ไว้ใน HTTP request เดียวแบบ atomic"
---

ใช้ `POST /api/batch` เพื่อส่งหลายคำขอพร้อมกันใน request เดียว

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

## ความปลอดภัย (`v0.14.0+`)

- อนุญาตเฉพาะ path ภายใน `/api/...` เท่านั้น (ป้องกัน path traversal, บล็อก URL ภายนอก และห้ามเรียกซ้อน `/api/batch`)
- บังคับใช้ค่า `batch.max_requests` (ค่าเริ่มต้น `50`, สูงสุด `200`) และ `batch.timeout` (วินาที) ตามที่ตั้งไว้ใน **Settings → Application**
- คงสิทธิ์ผู้ใช้และ Client IP จริงในทุก sub-request ทำให้ระบบ Rate Limit นับจำนวนต่อ sub-request อย่างแม่นยำ
