---
title: การ Query, กรอง และเรียงข้อมูล
description: ดึงข้อมูลจาก Collection ด้วย ?filter, ?sort, ?expand, ?fields และการแบ่งหน้า
slug: th/0.12/data/querying
---

ดึงข้อมูลจากทุก Collection ได้ที่ `GET /api/collections/:name/records`:

```http
GET /api/collections/posts/records?page=1&perPage=20&sort=-created_at&expand=author&fields=id,title,author.name&filter=(published=true && views>=100)
```

## Query Parameters

| Parameter | ตัวอย่าง | คำอธิบาย |
|---|---|---|
| `page` / `perPage` | `page=1&perPage=30` | แบ่งหน้า (ค่าเริ่มต้น `30`, สูงสุด `500`) |
| `filter` | `(status="active" \|\| author=@request.auth.id)` | เงื่อนไขกรองแบบ parameterized SQL |
| `sort` | `-created_at,title` | ใส่ `-` นำหน้าเพื่อเรียงจากมากไปน้อย |
| `expand` | `author,comments.user` | ดึงข้อมูลจาก `relation` มาพร้อมกัน |
| `fields` | `id,title,author.email` | เลือกเฉพาะฟิลด์ที่ต้องการลดขนาด payload |

## ตัวดำเนินการ (Operators)

| Operator | ความหมาย |
|---|---|
| `=` / `!=` | เท่ากับ / ไม่เท่ากับ |
| `>` / `>=` / `<` / `<=` | เปรียบเทียบตัวเลขหรือวันที่ |
| `~` / `!~` | ค้นหาคำแบบไม่สนตัวพิมพ์เล็ก-ใหญ่ (`ILIKE` / `NOT ILIKE`) |
| `&&` / `\|\|` | AND / OR (รองรับวงเล็บซ้อน) |

> **ความปลอดภัย:** ตัว parser ป้องกัน SQL injection ด้วย parameterized query และบล็อกการกรองคอลัมน์ลับ (`password_hash`, `token_key`) หรือ system tables อัตโนมัติ
