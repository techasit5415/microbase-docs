---
title: "ระบบจัดเก็บไฟล์ (Local & S3)"
description: "เก็บไฟล์บนดิสก์หรือสลับไปใช้ AWS S3, Cloudflare R2 หรือ MinIO พร้อม Thumbnail และ File Tokens"
---

ค่าเริ่มต้น Microbase เก็บไฟล์ไว้ที่ `DATA_DIR=./storage` และสามารถสลับไปใช้ **S3 / Cloudflare R2 / MinIO** ได้แบบ live ไม่ต้อง restart

## ตั้งค่า S3 ใน `microbase.conf`

```dotenv
S3_ENABLED=true
S3_ENDPOINT=https://<account>.r2.cloudflarestorage.com
S3_BUCKET=microbase-files
S3_REGION=auto
S3_ACCESS_KEY=your-access-key
S3_SECRET_KEY=your-secret-key
S3_FORCE_PATH_STYLE=true
```

## Thumbnails, File Tokens และการป้องกัน File BOLA (`v0.14.0+`)

- ย่อรูปอัตโนมัติ: `GET /api/files/:collection/:recordId/:filename?thumb=300x300` (หรือ `GET /api/files/:filename?thumb=300x300`) จำกัดขนาด preset (`32..1024`) เพื่อป้องกัน image-bomb DoS
- **ตรวจสิทธิ์ระดับ Record (BOLA Protection)**: หากไฟล์ถูกผูกไว้กับ Record ใน Collection ใดๆ ระบบจะบังคับตรวจ `view` API Rule ของ Record นั้นก่อนเปิดไฟล์เสมอ (ป้องกันผู้ใช้คนอื่นเดาชื่อไฟล์เพื่อดาวน์โหลดข้ามบัญชี)
- สำหรับแท็ก `<img>` / `<video>` หรือลิงก์ดาวน์โหลด ขอ short-lived token (อายุ 2 นาที) ได้ที่ `POST /api/files/token` แล้วแนบ `?token=<FILE_TOKEN>` โดย File Token จะถูกเพิกถอนทันทีหากผู้ใช้เปลี่ยนรหัสผ่านหรือบัญชีถูกลบ
