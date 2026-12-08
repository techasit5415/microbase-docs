---
title: ความปลอดภัยและการเข้ารหัส
description: "กลไกความปลอดภัยเชิงลึกใน Microbase: AES-256-GCM, HttpOnly Cookie,
  CSRF Guard, Anti-IP-Spoofing และ SSRF Protection"
slug: th/0.13/security/hardening
---

Microbase มาพร้อมมาตรการความปลอดภัยหลายชั้นตั้งแต่ค่าเริ่มต้น:

* **เข้ารหัส Secret ใน DB (`ENCRYPTION_KEY`)**: ข้อมูลลับทั้งหมดใน PostgreSQL (SMTP, S3, Redis, OAuth, Webhook) ถูกเข้ารหัสด้วย **AES-256-GCM** (`enc:v1:...`)
* **Admin UI Cookie + CSRF Guard**: Session ของ Superuser ใช้ `HttpOnly; SameSite=Strict` cookie (`mb_admin_token`) แทน `localStorage` พร้อมตรวจ header `X-Requested-With: Microbase` กัน CSRF
* **Anti-IP-Spoofing**: ใช้ direct peer IP เป็นค่าเริ่มต้น และเชื่อถือ `X-Forwarded-For` เฉพาะเมื่อมาจาก Trusted Proxy ที่กำหนดไว้
* **SSRF Protection**: บล็อกการยิง Webhook/Cron ไปยัง loopback, private LAN, link-local (`169.254.169.254`) และ IPv6 ULA โดยอัตโนมัติ
* **CI Security Audit**: รัน `govulncheck` และ `npm audit --audit-level=high` ทุก push และทุกสัปดาห์
