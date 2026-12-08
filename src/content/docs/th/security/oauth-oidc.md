---
title: "OAuth2 และ OIDC"
description: "ตั้งค่าล็อกอินด้วย Google, Discord และ Custom OIDC พร้อม PKCE/State Validation"
---

Microbase รองรับ **Google**, **Discord** และ **Custom OIDC**

## ตั้งค่าแบบ Config-First (`microbase.conf`)

เก็บ Client Secret ไว้ใน `microbase.conf` เพื่อไม่ให้ถูกเขียนลงฐานข้อมูล:

```dotenv
OAUTH_GOOGLE_CLIENT_ID=your-google-client-id
OAUTH_GOOGLE_CLIENT_SECRET=your-google-client-secret
OAUTH_DISCORD_CLIENT_ID=your-discord-client-id
OAUTH_DISCORD_CLIENT_SECRET=your-discord-client-secret
OAUTH_OIDC_CLIENT_ID=your-oidc-client-id
OAUTH_OIDC_CLIENT_SECRET=your-oidc-client-secret
OAUTH_OIDC_ISSUER_URL=https://idp.example.com
```

## ขั้นตอนการเชื่อมต่อ

1. ดึงรายการ provider ที่เปิดอยู่จาก `GET /api/collections/users/auth-methods`
2. ส่งผู้ใช้ไปหน้า authorization ของ provider พร้อม state และ PKCE
3. แลก authorization code ที่ `POST /api/collections/users/auth-with-oauth2`

> **ความปลอดภัย (`v0.14.0+`):**
> - **บังคับใช้ S256 PKCE อัตโนมัติ**: ทุก OAuth2/OIDC provider (`google`, `discord`, `oidc`) สร้าง `state` แบบใช้ครั้งเดียวทิ้งคู่กับ RFC 7636 `S256` PKCE (`code_challenge` / `code_verifier`) เสมอ
> - **ป้องกัน Pre-Account Takeover**: ตรวจสอบ allowlist ของ `redirect_to` กับ `AppURL` และ `CORS_ORIGINS`, ปฏิเสธการผูกเข้ากับบัญชีที่มีรหัสผ่านอยู่แล้วหาก IdP ไม่ยืนยัน `email_verified: true`, และสุ่ม `token_key` 50 ตัวอักษรไม่ซ้ำกันให้ผู้ใช้ OAuth ใหม่ทุกคนเพื่อให้เพิกถอน session ได้ทันที
