---
title: การสำรองและกู้คืนข้อมูล
description: สร้าง ดาวน์โหลด และกู้คืน Backup ฐานข้อมูล PostgreSQL
  อย่างปลอดภัยด้วย pg_dump และ psql
slug: th/0.12/ops/backups
---

จัดการ Backup ของ PostgreSQL ได้จาก **Settings → Backups** หรือ `/api/backups`:

* `GET /api/backups` — ดูรายการไฟล์ backup
* `POST /api/backups` — สร้าง backup ใหม่ด้วย `pg_dump` (บันทึกด้วยสิทธิ์ `0600`)
* `GET /api/backups/:name` — ดาวน์โหลดไฟล์ backup
* `POST /api/backups/:name/restore` — กู้คืนฐานข้อมูลด้วย `psql`
* `DELETE /api/backups/:name` — ลบไฟล์ backup

> **ความปลอดภัย:** ส่งรหัสผ่านให้ `pg_dump`/`psql` ผ่าน `PG*` env vars (ไม่โผล่ใน `ps`) และบล็อก `psql` meta-commands ที่อันตราย (`\!`) ระหว่าง restore
