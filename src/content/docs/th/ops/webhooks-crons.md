---
title: "Webhooks และ Cron Jobs"
description: "สร้างระบบแจ้งเตือนอัตโนมัติ (Discord, FCM, HTTP Webhook) และงานตั้งเวลา Cron Jobs พร้อม SSRF Protection"
---

## Webhooks

ส่งคำขอ HTTP ออกเมื่อเกิด event `create`, `update` หรือ `delete` บน Collection:
- รองรับ **Discord**, **FCM** และ **Generic Webhook** พร้อม custom headers, auth token, HMAC secret และ retry อัตโนมัติ
- ทดสอบยิงได้ทันทีผ่านปุ่ม Test หรือ `POST /api/webhooks/:id/test`

## Cron Jobs

ตั้งเวลารันงานอัตโนมัติด้วย cron expression 5 ช่อง (`*/5 * * * *`) ได้ที่ **Settings → Crons** หรือ `/api/crons`

> **SSRF Protection:** บล็อกการยิงไปยัง loopback, private LAN และ cloud metadata IP โดยอัตโนมัติ (เปิดใช้ใน dev ได้ด้วย `ALLOW_PRIVATE_WEBHOOKS=true`)
