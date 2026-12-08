---
title: "ความปลอดภัยและการเข้ารหัส"
description: "กลไกความปลอดภัยเชิงลึกใน Microbase: AES-256-GCM, HttpOnly Cookie, CSRF Guard, Anti-IP-Spoofing และ SSRF Protection"
---

Microbase มาพร้อมมาตรการความปลอดภัยหลายชั้นตั้งแต่ค่าเริ่มต้น:

- **เข้ารหัส Secret ใน DB (`ENCRYPTION_KEY`)**: ข้อมูลลับทั้งหมดใน PostgreSQL (SMTP, S3, Redis, OAuth, Webhook) ถูกเข้ารหัสด้วย **AES-256-GCM** (`enc:v1:...`)
- **Admin UI Cookie + CSRF Guard**: Session ของ Superuser ใช้ `HttpOnly; SameSite=Strict` cookie (`mb_admin_token`) แทน `localStorage` พร้อมตรวจ header `X-Requested-With: Microbase` กัน CSRF
- **Anti-IP-Spoofing (`TrustedProxy.TrustedCIDRs`)**: ใช้ direct peer IP (`RemoteAddr`) เป็นค่าเริ่มต้น โดยจะเชื่อถือ `X-Forwarded-For` / `X-Real-IP` เฉพาะเมื่อ peer มาจาก `trusted_cidrs` (หรือ reverse proxy ในวง loopback/private) และไล่อ่าน IP จาก **ขวาไปซ้าย** เพื่อป้องกันการปลอม IP ฝั่งซ้ายสุด (`v0.14.0+`)
- **ป้องกันการดาวน์โหลดไฟล์ข้ามผู้ใช้ (File BOLA) และเพิกถอน File Token ทันที (`v0.14.0+`)**: การดาวน์โหลดไฟล์ (`GET /api/files/:filename` และ `GET /api/files/:collection/:recordId/:filename`) บังคับตรวจสิทธิ์ตาม `view` API Rule ของ Record เจ้าของไฟล์ และตรวจ `token_key` แบบสดทุกครั้ง ทำให้บัญชีที่ถูกลบหรือเปลี่ยนรหัสผ่านไม่สามารถใช้ File Token เดิมต่อได้
- **ป้องกัน Timing User Enumeration และบังคับตรวจ Schema Constraints ฝั่ง Server (`v0.14.0+`)**: หน้า Login รัน dummy **Argon2id** เมื่อไม่พบอีเมลเพื่อกันการจับเวลาเดาบัญชี, บล็อก non-superuser ไม่ให้แก้ `email` ตรงๆ ผ่าน `PATCH /records/:id` (และต้องส่ง `oldPassword` เมื่อเปลี่ยนรหัสผ่าน), รวมถึงบังคับตรวจ `select` (`values`), `min`/`max`, `pattern` (Regex), `only_int`, และ `only_domains`/`except_domains` ทั้งบน `/records` และ `/register`
- **SSRF Protection & JS Hook Isolation**: บล็อกการยิง Webhook, Cron และ `$http.send()` ใน JS Hooks ไปยัง loopback, private LAN และ link-local (`169.254.169.254`) โดยอัตโนมัติ พร้อมบังคับตรวจชื่อ Collection ใน `$apis.requireAuth("collection")` และกรอง SQL Injection ใน `findRecordsByFilter` (`v0.14.0+`)
- **Supply-Chain & CI Security Audit (`v0.14.0+`)**: ระบบ Self-Update รองรับการตรวจลายเซ็นดิจิทัล **Ed25519** (`checksums.txt.sig` ผ่าน `UPDATE_SIGNING_PUBLIC_KEY`), ล็อก GitHub Actions ทุกตัวด้วย Full Commit SHA 40 ตัวอักษร และรัน `govulncheck` + `npm audit --audit-level=high` ทุก push และทุกสัปดาห์
- **Admin UI CSP, HSTS และการป้องกันเพิ่มเติม (`v0.14.1+`)**: เพิ่ม `Content-Security-Policy` บน `/_/`, `Strict-Transport-Security` (HTTPS), `Permissions-Policy`, กรอง URI scheme ในฟิลด์ `file` (บล็อก `javascript:`/`data:`), ป้องกันการแนบชื่อไฟล์ข้าม Record (`verifyFileReferencesNotHijacked`) + `Cache-Control: private, no-store`, ตรวจขนาดภาพ 25 MP ผ่าน `image.DecodeConfig` กัน Image Bomb, บล็อก SSRF วง CGNAT/NAT64, บังคับ `IsSuperuserIPAllowed` ทุก auth middleware, ตัดฟิลด์ `Hidden` จาก filter/sort/vector/webhooks สำหรับ non-superuser และเพิ่ม `GET /api/superusers/me` สำหรับตรวจสอบ session ของ Admin UI
