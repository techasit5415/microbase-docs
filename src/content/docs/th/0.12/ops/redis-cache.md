---
title: Redis Cache และ Rate Limits
description: ขยายระบบหลายเครื่องด้วย Redis Cache แบบ Hot-Swap และตั้งค่า Rate
  Limits แยกตาม Endpoint
slug: th/0.12/ops/redis-cache
---

## Cache Backend

* **In-Memory (ค่าเริ่มต้น)**: ไม่ต้องลงเพิ่ม มี TTL eviction อัตโนมัติและจำกัดสูงสุด 100,000 keys
* **Redis**: ตั้งค่า `REDIS_URL=redis://:password@127.0.0.1:6379/0` ใน `microbase.conf` หรือสลับแบบ live ใน **Settings → Database & Cache** (ระบบตรวจ `PING` ก่อนสลับจริง)

## Rate Limiting

ปรับแต่ง Rate Limit สำหรับแต่ละ route (เช่น login, OTP, upload) ได้ที่ **Settings → Rate Limits** เมื่อเปิดใช้ Redis ตัวนับจะถูกแชร์ร่วมกันทุก instance
