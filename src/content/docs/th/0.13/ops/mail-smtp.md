---
title: การส่งอีเมล (SMTP)
description: ตั้งค่า SMTP สำหรับอีเมลยืนยันตัวตน, รีเซ็ตรหัสผ่าน และ OTP พร้อม
  Dev Mail Box ใน Terminal
slug: th/0.13/ops/mail-smtp
---

ตั้งค่า SMTP ได้ทั้งจากหน้า **Settings → Mail Settings** หรือผ่าน `microbase.conf`:

```dotenv
SMTP_ENABLED=true
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USERNAME=apikey
SMTP_PASSWORD=your-smtp-password
SMTP_SENDER_NAME=Microbase
SMTP_SENDER_ADDRESS=noreply@example.com
```

* ทดสอบส่งอีเมลจริงได้จากปุ่ม **Send test** หรือ `POST /api/settings/mail/test`
* หากยังไม่เปิด SMTP ในโหมด dev ระบบจะแสดงกรอบ **Dev Mail / OTP** บน terminal ให้อ่านและก๊อปรหัส OTP ได้ทันที
