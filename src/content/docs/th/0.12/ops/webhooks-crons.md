---
title: Webhooks และ Cron Jobs
description: แจ้งเตือนอัตโนมัติ (Discord, Slack, Telegram, FCM, HTTP) พร้อม
  Filter, Template, Replay Logs และ Cron แบบ HTTP/SQL/Email
slug: th/0.12/ops/webhooks-crons
---

## Webhooks

ส่งคำขอ HTTP อัตโนมัติเมื่อเกิด event `create`, `update` หรือ `delete` บน Collection ได้ที่ **Settings → Webhooks** (`/api/webhooks`):

* **Providers**: รองรับ **Discord**, **Slack**, **Telegram**, **Firebase FCM** และ **Generic HTTP Webhook**
* **แก้ไขได้ทันที (`PUT /api/webhooks/:id`)**: มีปุ่ม **Edit** แก้ URL, Filter, Template หรือ Headers ได้เลยโดยไม่ต้องลบสร้างใหม่ (เว้นว่าง Secret/Token จะคงค่าเดิมที่เข้ารหัสไว้)
* **Dropdown เลือก Collection + `FilterAutocomplete`**: เลือกชื่อ Collection จริง (หรือ `*`) และพิมพ์ Filter Condition พร้อมแนะนำชื่อฟิลด์จริงและแบ่งสี syntax
* **Template Presets (1 คลิก)**: ปุ่มเติม template สำเร็จรูปสำหรับ Discord, Slack, Telegram และ JSON (`{{collection}}`, `{{event}}`, `{{record.<field>}}`)
* **Delivery History & Replay**: ดูประวัติการส่งล่าสุด 50 รายการ (`GET /api/webhooks/:id/logs`) และกด Replay ส่งซ้ำได้ (`POST /api/webhooks/:id/logs/:logId/replay`)

## Cron Jobs

ตั้งเวลาทำงานอัตโนมัติด้วย cron expression 5 ช่อง (`*/5 * * * *`) ที่ **Settings → Crons** (`/api/crons`) พร้อมแสดง **คำแปลภาษาคน + เวลารันรอบถัดไป** สดๆ ใต้ช่องกรอก:

* **HTTP Request / Webhook**: รองรับ `GET/POST/PUT/DELETE`, JSON Payload, **Custom Headers JSON** และ **Bearer Token** (เข้ารหัสด้วย `ENCRYPTION_KEY`)
* **SQL Query (PostgreSQL)**: รันคำสั่ง SQL ตามเวลาที่กำหนด
* **Email (SMTP)**: ส่งอีเมลรายงาน/แจ้งเตือนตามเวลาโดยใช้ SMTP จาก Mail Settings หรือ `microbase.conf`
* **System Crons & Run History**: แก้เวลาของ `__mbLogsPrune__` และ `__mbAutoBackup__` (กำหนดจำนวนไฟล์ที่เก็บ `max_backups`) พร้อมดูประวัติการรันล่าสุด 50 ครั้ง (`GET /api/crons/:id/logs`)

> **SSRF Protection:** บล็อกการยิงไปยัง loopback, private LAN และ cloud metadata IP โดยอัตโนมัติ (เปิดใช้ใน dev ได้ด้วย `ALLOW_PRIVATE_WEBHOOKS=true`)
