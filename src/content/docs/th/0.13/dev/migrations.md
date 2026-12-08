---
title: File-Based Migrations
description: จัดการเวอร์ชันโครงสร้างฐานข้อมูลด้วยไฟล์ SQL และ JSON Snapshot ใน mb_migrations
slug: th/0.13/dev/migrations
---

Microbase เก็บประวัติการรันไว้ในตาราง `_migrations` และอ่านไฟล์ `.sql` / `.json` จาก `./mb_migrations`

```bash
# สร้างไฟล์ SQL migration ใหม่
./microbase migrate create add_posts_index

# รัน migration ที่ยังไม่ถูกรัน
./microbase migrate up

# ดูสถานะ
./microbase migrate status

# ย้อนกลับ migration ล่าสุด
./microbase migrate down

# ส่งออก schema ปัจจุบันเป็น JSON snapshot
./microbase migrate snapshot
```

## รูปแบบไฟล์ SQL Migration

```sql
-- +migrate Up
CREATE INDEX IF NOT EXISTS idx_posts_published ON posts (published);

-- +migrate Down
DROP INDEX IF EXISTS idx_posts_published;
```
