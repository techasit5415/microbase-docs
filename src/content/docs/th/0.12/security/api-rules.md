---
title: API Rules และการควบคุมสิทธิ์
description: ตั้งค่า list, view, create, update, delete rules ด้วยตัวแปร
  @request.auth และสูตรใช้งานจริง
slug: th/0.12/security/api-rules
---

ทุก Collection มี 5 กฎควบคุมสิทธิ์แยกกัน: `list_rule`, `view_rule`, `create_rule`, `update_rule` และ `delete_rule`

## รูปแบบค่าของกฎ

| ค่า | ความหมาย |
|---|---|
| `null` (ล็อก) | **เฉพาะ Superuser เท่านั้น** (ค่าเริ่มต้นที่ปลอดภัยที่สุด) |
| `""` (สตริงว่าง) | **สาธารณะ (Public)** ทุกคนเข้าถึงได้แม้ไม่ล็อกอิน |
| Expression เช่น `owner = @request.auth.id` | อนุญาตเฉพาะ record ที่ตรงเงื่อนไข (แปลงเป็น parameterized SQL `WHERE`) |

## Macros ที่ใช้บ่อย

* `@request.auth.id` — ID ของผู้ใช้ที่ล็อกอินอยู่
* `@request.auth.email` — อีเมลของผู้ใช้ที่ล็อกอินอยู่
* `@request.auth.role` — role (`user` หรือ `superuser`)
* `@request.auth.verified` — สถานะยืนยันอีเมล (`true` / `false`)

## สูตรยอดนิยม

* **อ่านได้ทุกคน แก้ได้เฉพาะเจ้าของ:** `list_rule: ""`, `create_rule: @request.auth.id != ""`, `update_rule: owner = @request.auth.id`
* **เห็นเฉพาะที่เผยแพร่หรือของตัวเอง:** `list_rule: status = "published" || author = @request.auth.id`
* **เฉพาะผู้ใช้ที่ยืนยันอีเมลแล้ว:** `create_rule: @request.auth.id != "" && @request.auth.verified = true`
