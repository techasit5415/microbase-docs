---
title: "Webhooks และ Cron Jobs"
description: "สร้างระบบแจ้งเตือนอัตโนมัติ (Discord, Slack, Telegram, FCM, HTTP Webhook) พร้อม Filter Condition, Payload Template, Delivery Replay และ Cron Jobs"
---

## Webhooks

ส่งคำขอ HTTP ออกเมื่อเกิด event `create`, `update` หรือ `delete` บน Collection ได้ที่ **Settings → Webhooks** (`/_/settings/webhooks`):

- **Providers**: รองรับ **Discord**, **Slack**, **Telegram Bot**, **Firebase FCM** และ **Generic HTTP** พร้อม custom headers, auth token, HMAC-SHA256 signing secret และ retry อัตโนมัติ
- **Filter Condition (`filter_expr`)**: ตั้งเงื่อนไขแบบ PocketBase (เช่น `status = "approved" && priority != "low"`) เพื่อยิงเฉพาะเมื่อ record ตรงเงื่อนไข
- **Custom Payload Template (`payload_template`)**: กำหนด JSON body เองได้ด้วยตัวแปร `{{collection}}`, `{{event}}`, `{{timestamp}}` และ `{{record.field}}` (escape สำหรับ JSON ให้อัตโนมัติ)
- **Delivery History และ Replay**:
  - `GET /api/webhooks/:id/logs` — ดูประวัติการยิงล่าสุด 50 รายการ (HTTP status, latency, request/response body; เก็บได้สูงสุด 100 รายการต่อ webhook)
  - `POST /api/webhooks/:id/logs/:logId/replay` — กดยิง payload เดิมซ้ำได้ทันที
- ทดสอบยิงได้ทันทีผ่านปุ่ม **Test** หรือ `POST /api/webhooks/:id/test`

## Cron Jobs

ตั้งเวลารันงาน HTTP, SQL หรืองานบำรุงรักษาระบบด้วย cron expression 5 ช่อง (`*/5 * * * *`) ได้ที่ **Settings → Crons** หรือ `/api/crons`:

- **แก้ไขและเปิด-ปิด System Crons**: `__mbLogsPrune__` และ `__mbAutoBackup__` สามารถเปิด-ปิดและแก้ไข schedule ได้ผ่าน `PATCH /api/crons/:id`
- **Backup Retention (`max_backups`)**: กำหนดจำนวนไฟล์ `microbase_*.sql` ล่าสุดที่ `__mbAutoBackup__` จะเก็บไว้ (ค่าเริ่มต้น `7` ไฟล์, ใส่ `0` เพื่อเก็บทั้งหมด) โดยระบบจะลบไฟล์เก่าที่เกินจำนวนให้อัตโนมัติ
- **Run History**: ดูประวัติการรันย้อนหลังล่าสุด 50 ครั้ง (สถานะ, ระยะเวลา, วันเวลา) ผ่านปุ่ม **History** หรือ `GET /api/crons/:id/logs`

> **SSRF Protection:** บล็อกการยิงไปยัง loopback, private LAN และ cloud metadata IP โดยอัตโนมัติ (เปิดใช้ใน dev ได้ด้วย `ALLOW_PRIVATE_WEBHOOKS=true`)
