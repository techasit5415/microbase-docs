---
title: หน้า Admin Dashboard (/_/)
description: "การใช้งาน Svelte 5 Admin UI ที่ฝังใน binary: Collections, ERD
  Canvas, SQL Console, Logs, Settings และ System Update"
slug: th/0.12/guides/admin-ui
---

Admin Dashboard ถูก build และฝังอยู่ใน Go binary ผ่าน `go:embed` เข้าใช้งานได้ที่ `http://localhost:3000/_/` (ปิดได้ด้วย `--no-ui` หรือ `DISABLE_ADMIN_UI=true`)

## ความปลอดภัยของ Admin Session

* ล็อกอิน Superuser ใช้ **`HttpOnly; SameSite=Strict` cookie** (`mb_admin_token`) แทน `localStorage` เพื่อป้องกัน token รั่วจาก XSS
* ทุกคำขอที่แก้ไขข้อมูล (`POST`, `PUT`, `PATCH`, `DELETE`) แนบ header `X-Requested-With: Microbase` เพื่อกัน CSRF

## เมนูหลักในหน้า Admin

* **Collections (`/`)**: สร้าง/แก้ไขตารางและฟิลด์ทั้ง 17 ชนิด, ดูและแก้ไข Records, ค้นหาด้วย filter, และอัปโหลดไฟล์
* **ERD Canvas (`/_/erd`)**: แสดงความสัมพันธ์ (Relation) ระหว่าง Collections แบบ interactive diagram
* **SQL Console (`/_/sql`)**: รันคำสั่ง SQL บน PostgreSQL โดยตรงพร้อมดูผลลัพธ์แบบตาราง
* **Logs (`/_/logs`)**: ดู HTTP request logs ย้อนหลัง กรองตาม status, method, path หรือเวลา
* **Settings (`/_/settings/:section`)**:
  * **Application**: ตั้งชื่อแอป, URL, Appearance และการ์ด **System Update** (Check / Dry-Run Verify / Update Now)
  * **Database & Cache**: ดูสถานะ PostgreSQL, ทดสอบการเชื่อมต่อ และสลับ Redis cache แบบ live (แสดง badge `Managed via microbase.conf` อัตโนมัติหากล็อกค่าไว้ใน config)
  * **Mail Settings (SMTP)** และ **Files Storage (S3/R2/MinIO)**: ตั้งค่าและทดสอบได้ทันทีจากหน้าเว็บ หรือล็อกเป็น read-only ผ่าน `microbase.conf`
  * **Backups, Crons, Webhooks, Rate Limits, Export/Import**: จัดการงานปฏิบัติการทั้งหมดครบจบในหน้าเดียว
