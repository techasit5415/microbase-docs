---
title: OAuth2 และ OIDC
description: ตั้งค่าล็อกอินด้วย Google, Discord และ Custom OIDC พร้อม PKCE/State Validation
slug: th/0.12/security/oauth-oidc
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

> **ความปลอดภัย:** ตรวจสอบ allowlist ของ redirect URI, ใช้ state แบบครั้งเดียวทิ้ง และไม่ auto-link อีเมลที่ยังไม่ verified เพื่อกัน account takeover
