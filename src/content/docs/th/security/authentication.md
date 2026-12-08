---
title: "Authentication, JWT และ OTP"
description: "การสมัครสมาชิก, ล็อกอินด้วยรหัสผ่าน, JWT พร้อม Instant Revocation, OTP, รีเซ็ตรหัสผ่าน และ Impersonation"
---

Auth Collections (เช่น `users`) มีระบบ Authentication พร้อมใช้ครบวงจรทันที

## Endpoints หลัก

| Method | Endpoint | หน้าที่ |
|---|---|---|
| `POST` | `/api/collections/users/records` | สมัครสมาชิกใหม่ |
| `POST` | `/api/collections/users/auth-with-password` | ล็อกอินด้วยอีเมล/รหัสผ่าน คืน JWT + ข้อมูลผู้ใช้ |
| `POST` | `/api/collections/users/auth-refresh` | ต่ออายุ JWT |
| `POST` | `/api/collections/users/request-otp` | ขอรหัส OTP |
| `POST` | `/api/collections/users/auth-with-otp` | ยืนยัน OTP (จำกัดจำนวนครั้งกัน brute-force) |
| `POST` | `/api/collections/users/request-password-reset` | ขอรีเซ็ตรหัสผ่าน |
| `POST` | `/api/collections/users/confirm-password-reset` | ยืนยันรหัสผ่านใหม่ |
| `POST` | `/api/collections/users/request-verification` | ส่งอีเมลยืนยันตัวตน |
| `POST` | `/api/collections/users/impersonate/:id` | สวมสิทธิ์ผู้ใช้ (เฉพาะ Superuser) |

## Instant Session Revocation และการป้องกันการยึดบัญชี (`v0.14.0+`)

ทุก JWT ฝัง fingerprint ของ `token_key` (สำหรับ Auth Collections) หรือ `password_hash` (สำหรับ Superusers):
- เมื่อเปลี่ยนหรือรีเซ็ตรหัสผ่าน ระบบจะหมุน `token_key` ใหม่และ **เพิกถอนโทเค็นเก่าทั้งหมดทันที** (รวมถึง File Tokens และตัดสาย **SSE Realtime** ที่เปิดค้างอยู่ทันที)
- ผู้ใช้ทั่วไปไม่สามารถแก้ไข `email` หรือ `verified` ผ่าน `PATCH /api/collections/:name/records/:id` ได้โดยตรง และการเปลี่ยน `password` ของตนเองต้องแนบ `oldPassword` ที่ถูกต้องเสมอ
- การล็อกอินด้วยอีเมลที่ไม่มีในระบบจะรัน dummy Argon2id เสมอเพื่อป้องกันการวัดเวลาตรวจสอบรายชื่ออีเมล (Timing Enumeration)
- ทุกเส้นทาง Alias ของ Superuser Login (`/api/superusers/login`, `/api/collections/_superusers/auth-with-password`, `/api/admins/auth-with-password`) ใช้ตัวนับ Rate Limit ชุดเดียวกันเพื่อป้องกันการสลับ path ยิง brute-force
