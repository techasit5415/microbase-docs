---
title: การตั้งค่า microbase.conf
description: วิธีตั้งค่า Microbase ผ่าน microbase.conf และ OS Environment
  Variables พร้อมระบบล็อก secret แบบ Config-First
slug: th/0.12/guides/configuration
---

Microbase ใช้ไฟล์มาตรฐานเดียวคือ **`microbase.conf`** ร่วมกับ **OS Environment Variables** (สำหรับ Docker, Kubernetes และ `systemd`) และจะไม่โหลดไฟล์ `.env` อัตโนมัติ

## ลำดับการค้นหาไฟล์ Config

1. ระบุผ่าน Flag: `-c /path/to/microbase.conf` หรือ `--config /path/to/microbase.conf`
2. ในโฟลเดอร์ที่รัน: `./microbase.conf`
3. Path มาตรฐานของระบบปฏิบัติการ:
   * **Linux / macOS:** `/etc/microbase/microbase.conf`
   * **Windows:** `%ProgramData%\microbase\microbase.conf`
4. **OS Environment Variables** จะมีสิทธิ์เหนือค่าในไฟล์เสมอ

## การสร้างไฟล์ Config ระดับระบบ (Linux)

```bash
sudo ./microbase init-config
sudo chown root:microbase /etc/microbase/microbase.conf
sudo chmod 640 /etc/microbase/microbase.conf
```

บน Linux/macOS ระบบจะตรวจสิทธิ์ไฟล์ทุกครั้งที่เปิดเซิร์ฟเวอร์ และแจ้ง `WARN` หากสิทธิ์กว้างเกินไป (`0600` และ `0640` ผ่านโดยไม่มี warning)

## ตัวแปรหลัก

| ตัวแปร | จำเป็น | ค่าเริ่มต้น | คำอธิบาย |
|---|---|---|---|
| `DATABASE_URL` | ใช่ | — | PostgreSQL connection URI |
| `JWT_SECRET` | แนะนำ | สุ่มอัตโนมัติ | กุญแจเซ็น JWT (`openssl rand -hex 32`) |
| `ENCRYPTION_KEY` | แนะนำ | สุ่มอัตโนมัติ | กุญแจ 32-byte hex สำหรับเข้ารหัส AES-256-GCM ใน DB |
| `HOST` / `PORT` | ไม่ | `0.0.0.0` / `3000` | Host และ Port ที่เปิดรับ |
| `CORS_ORIGINS` | แนะนำใน Prod | `*` | รายการ CORS origins คั่นด้วย `,` |
| `DISABLE_ADMIN_UI` | ไม่ | `false` | ปิด Admin UI (`/_/`) สำหรับรันแบบ API-only |
| `DEV` | ไม่ | `false` | เปิด debug log และแสดง Dev Mail/OTP box ใน terminal |
| `ALLOW_PRIVATE_WEBHOOKS` | ไม่ | `false` | อนุญาตให้ Webhook ยิงเข้า IP ภายใน (ใช้เฉพาะ dev) |
| `DATA_DIR` | ไม่ | `./storage` | โฟลเดอร์เก็บไฟล์ local |
| `HOOKS_DIR` | ไม่ | `./mb_hooks` | โฟลเดอร์เก็บ JS hooks |
| `MIGRATIONS_DIR` | ไม่ | `./mb_migrations` | โฟลเดอร์เก็บ SQL/JSON migrations |

## ระบบ Config-First (ล็อก Secret ไม่ให้แก้ผ่านหน้าเว็บ)

เมื่อกำหนด `DATABASE_URL`, `REDIS_URL`, `S3_*`, `SMTP_*` หรือ `OAUTH_*` ใน `microbase.conf` หรือ OS env:

* ค่าลับจะ **ไม่ถูกบันทึกลง PostgreSQL**
* การยิง API `PUT` เพื่อแก้ค่าเหล่านั้นจะถูกปฏิเสธด้วย `409 CONFIG_MANAGED`
* หน้า Admin UI จะแสดง badge **`Managed via microbase.conf`** และปิดปุ่ม Save อัตโนมัติ
