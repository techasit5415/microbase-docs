---
title: "การอัปเดตเวอร์ชันและ Dry-Run"
description: "ตรวจสอบเวอร์ชันใหม่, ทดสอบตรวจ SHA-256 แบบ Dry-Run และอัปเดต Binary แบบ Atomic จาก Admin UI หรือ CLI"
---

Microbase มีระบบ **Self-Updater แบบ Fail-Closed** ใช้ได้ทั้งจากหน้า **Admin UI** (`Settings → Application → System Update`) และ **CLI**

## ขั้นตอนการตรวจสอบความปลอดภัย

ทุกครั้งที่อัปเดต (ทั้ง Dry-Run และอัปเดตจริง) ระบบจะตรวจสอบครบทุกขั้นก่อนแตะไฟล์ binary:
1. เช็คเวอร์ชันจาก GitHub Releases (มี cache 5 นาที และ fallback ผ่าน redirect อัตโนมัติหากติด GitHub API 403 rate-limit)
2. ดาวน์โหลดไฟล์ archive ของ OS/Arch นั้นๆ พร้อม `checksums.txt`
3. ตรวจ **SHA-256** — ถ้าไม่มี checksum หรือค่าไม่ตรงจะยกเลิกทันที
4. *(ทางเลือกเพิ่มเติมใน `v0.14.0+`)* หากตั้งค่า `UPDATE_SIGNING_PUBLIC_KEY` (Ed25519 public key ขนาด 32 ไบต์รูปแบบ hex หรือ base64) ระบบจะดาวน์โหลด `checksums.txt.sig` มาตรวจลายเซ็นดิจิทัล **Ed25519** ก่อนแตกไฟล์เสมอ
5. แตกไฟล์และตรวจ executable header (ELF / Mach-O / Windows PE)
6. เช็คสิทธิ์การเขียนไฟล์ที่ path ของ binary

## การทดสอบแบบ Dry-Run (ไม่แก้ Binary จริง)

```bash
./microbase update --dry-run
./microbase update --dry-run --to v0.14.0
```

หรือกดปุ่ม **Dry-Run Verify** ในหน้า **Settings → Application → System Update**

## การอัปเดตจริง

```bash
# เช็คว่ามีเวอร์ชันใหม่หรือไม่
./microbase update --check

# อัปเดตเป็นเวอร์ชันล่าสุด
./microbase update

# อัปเดตหรือย้อนกลับไปยัง tag ที่ระบุ
./microbase update --to v0.14.0
```

เมื่อกดอัปเดตจากหน้า **Admin UI** ระบบจะทำ graceful shutdown และ **Auto Self-Restart** อัตโนมัติ (`syscall.Exec` บน Linux/macOS ใน PID เดิม หรือเปิด binary ใหม่บน Windows) โดยหน้า Admin UI จะคอย poll `/health` และรีโหลดหน้าใหม่ทันทีที่เวอร์ชันใหม่พร้อมใช้งาน

หากอัปเดตผ่าน CLI ให้ restart Microbase เพื่อเริ่มใช้งานเวอร์ชันใหม่ (ค่าใน `microbase.conf` และฐานข้อมูลจะไม่ถูกกระทบ)
