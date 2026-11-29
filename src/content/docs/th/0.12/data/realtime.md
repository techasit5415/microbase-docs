---
title: Realtime (SSE)
description: รับ event การ create, update และ delete แบบเรียลไทม์ผ่าน
  Server-Sent Events (SSE)
slug: th/0.12/data/realtime
---

Microbase ส่งข้อมูลการเปลี่ยนแปลงของ records แบบเรียลไทม์ผ่าน **Server-Sent Events (SSE)** ที่ `/api/realtime`

## ขั้นตอนการเชื่อมต่อ

1. เปิด `EventSource` ไปที่ `/api/realtime` (หรือ `/api/realtime?token=<JWT>` สำหรับผู้ใช้ที่ล็อกอิน)
2. รับ event `PB_CONNECT` เพื่อรับ `clientId`
3. สมัครรับข้อมูลทั้ง Collection หรือเฉพาะ Record ผ่าน `POST /api/realtime`:

```bash
curl -X POST http://localhost:3000/api/realtime \
  -H "Authorization: Bearer <JWT>" \
  -H "Content-Type: application/json" \
  -d '{
    "clientId": "<CLIENT_ID>",
    "subscriptions": ["posts", "posts/RECORD_ID"]
  }'
```

## ข้อจำกัดและความปลอดภัย

* จำกัดสูงสุด **20 connections ต่อ 1 IP** และ **1,000 connections รวมทั้งเซิร์ฟเวอร์**
* ทุก event ที่ส่งออกจะถูกตรวจสิทธิ์ตาม `view_rule` ของผู้รับก่อนเสมอ
