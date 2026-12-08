---
title: "Realtime (SSE)"
description: "รับ event การ create, update และ delete แบบเรียลไทม์ผ่าน Server-Sent Events (SSE)"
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

## ข้อจำกัดและความปลอดภัย (`v0.14.0+`)

- จำกัดสูงสุด **20 connections ต่อ 1 IP** และ **1,000 connections รวมทั้งเซิร์ฟเวอร์**
- ทุก event ที่ส่งออกจะถูกตรวจสิทธิ์ตาม `view` API Rule ของผู้รับก่อนเสมอ พร้อมตัดฟิลด์ `hidden` และ `password_hash`/`token_key` ออกอัตโนมัติ
- สาย SSE ของผู้ใช้ที่ล็อกอินจะถูกตรวจสอบสถานะ Session (`token_key`) และวันหมดอายุของ JWT ซ้ำแบบเรียลไทม์ทั้งตอนส่ง heartbeat และก่อนส่ง event — หากบัญชีถูกลบหรือเปลี่ยนรหัสผ่าน สาย SSE ที่ค้างอยู่จะถูกตัดทันที
