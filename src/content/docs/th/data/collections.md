---
title: "Collections และชนิดฟิลด์"
description: "สร้าง Base, Auth และ View Collections บนตาราง PostgreSQL จริง พร้อมฟิลด์ 17 ชนิด"
---

ทุก Collection ใน Microbase คือตาราง PostgreSQL จริง (หรือ `VIEW`) จึงสามารถใช้ทั้ง REST API อัตโนมัติและ SQL Console ได้พร้อมกัน

## ประเภทของ Collection

| ประเภท | คำอธิบาย |
|---|---|
| **Base** | ตารางข้อมูลทั่วไปพร้อมคอลัมน์ `id`, `created_at`, `updated_at` และฟิลด์ที่กำหนดเอง |
| **Auth** | ตารางผู้ใช้พร้อม `email`, `password_hash`, `verified`, `token_key` และ auth endpoints อัตโนมัติ (เช่น `users`) |
| **View** | PostgreSQL `VIEW` แบบ read-only จากคำสั่ง `SELECT` |

## ชนิดฟิลด์ที่รองรับทั้งหมด (17 ชนิด)

| หมวดหมู่ | ชนิดฟิลด์ |
|---|---|
| ข้อความ | `text`, `editor`, `email`, `url`, `password` |
| ตัวเลขและ ID | `number`, `int`, `uuid` |
| ตรรกะและตัวเลือก | `bool`, `select` (เดี่ยว/หลายค่า) |
| วันที่ | `date`, `autodate` |
| โครงสร้างและพิกัด | `json`, `geoPoint` |
| ความสัมพันธ์และไฟล์ | `relation`, `file` (เดี่ยว/หลายไฟล์ พร้อม thumbnail) |
| AI / Embeddings | `vector` (คอลัมน์ `pgvector` กำหนดจำนวนมิติได้) |

> **การบังคับตรวจเงื่อนไขฟิลด์ฝั่ง Server (`v0.14.0+`)**: ข้อกำหนดของฟิลด์ใน Schema ทุกชนิด เช่น `required`, ตัวเลือก `values` และ `max_select` ของ `select`, ค่าต่ำสุด/สูงสุด (`min`/`max`), รูปแบบ Regex (`pattern`), `only_int`, และโดเมนที่อนุญาต/บล็อก (`only_domains`/`except_domains`) จะถูกตรวจสอบบังคับบนฝั่ง Go Backend เสมอทั้งใน `POST`/`PATCH` records และ `/register`
