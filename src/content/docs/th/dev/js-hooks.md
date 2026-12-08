---
title: "JavaScript Hooks (mb_hooks)"
description: "เขียน Business Logic เสริมด้วย Embedded Goja JavaScript Hooks โดยไม่ต้องคอมไพล์ Go ใหม่"
---

วางไฟล์ `*.js` (รวมถึง `*.pb.js`) ใน `./mb_hooks` (เปลี่ยนโฟลเดอร์ได้ด้วย `--hooksDir`) เพื่อดักจับ lifecycle events และสร้าง custom HTTP routes ด้วย Goja JS runtime ในตัว หากไม่มี `./mb_hooks` ระบบจะ fallback ไปโหลด `./pb_hooks` อัตโนมัติ (รวมถึง `./pb_migrations` หากไม่มี `./mb_migrations`)

```js
onRecordBeforeCreate("posts", (e) => {
  if (!e.data.slug && e.data.title) {
    e.data.slug = e.data.title.toLowerCase().replace(/\s+/g, "-");
  }
});

onRecordAfterCreate("orders", (e) => {
  console.log("Order created", e.record.id);
});
```

- รองรับ: `onRecordBeforeCreate`, `onRecordAfterCreate`, `onRecordBeforeUpdate`, `onRecordAfterUpdate`, `onRecordBeforeDelete`, `onRecordAfterDelete`
- หาก `throw` error ใน `Before*` hook ระบบจะยกเลิกการบันทึกและส่ง error กลับไปยัง client ทันที

## รองรับ PocketBase v0.23+ (`v0.13.0+`)

Microbase รองรับรูปแบบ Hook ยอดนิยมของ PocketBase v0.23+ เพื่อให้ย้ายไฟล์ `pb_hooks/*.pb.js` มาใช้งานได้ทันทีโดยแก้โค้ดน้อยที่สุด:

```js
routerAdd("POST", "/api/booking/reserve", (e) => {
  const data = new DynamicModel({ room_id: "", count: 0 });
  e.bindBody(data);
  if (!data.room_id) {
    throw new BadRequestError("room_id is required");
  }
  return e.json(201, { ok: true, room: data.room_id, user: e.auth.get("email") });
}, $apis.requireAuth("users"));

onRecordAfterUpdateSuccess((e) => {
  if (e.record.get("status") !== e.record.original().get("status")) {
    console.log("Status changed:", e.record.id);
  }
}, "bookings");
```

- **Routes & Auth Middleware (`v0.14.0+` Hardened)**: `routerAdd(method, path, handler, $apis.requireAuth("users"))` ตรวจบังคับว่าโทเค็นต้องมาจาก Auth Collection `"users"` ตรงตามที่ระบุ (Superuser ผ่านได้อัตโนมัติ), `$apis.requireSuperuserAuth()` บังคับตรวจ `role == "superuser"`, และ `e.auth.get("id")` คืนค่า Record ID ของผู้ใช้ทุก Auth Collection อย่างถูกต้อง
- **HTTP Error Constructors**: `BadRequestError`, `UnauthorizedError`, `ForbiddenError`, `NotFoundError` (ส่ง JSON format `{ status, code, message, data }` แบบ PocketBase SDK)
- **App, Record & Outbound HTTP Helpers**: `e.app.findCollectionByNameOrId`, `e.app.findFirstRecordByFilter`, `e.app.findRecordsByFilter` (รองรับ `{:param}` แบบ parameterized พร้อมตัวกรองป้องกัน SQL Injection และการเข้าถึงตารางระบบ), `e.app.save`, `e.app.delete`, `e.record.get(...)`, `e.record.original()` และ `$http.send(...)` (ผ่านตัวกรองป้องกัน SSRF ไปยัง Private/Loopback IP โดยอัตโนมัติ)
- **Hook & Auth Aliases**: `onRecordAfterCreateSuccess`, `onRecordAfterUpdateSuccess`, `onRecordAfterDeleteSuccess`, `cronAdd(id, expr, fn)` รวมถึง `/api/collections/_superusers/auth-with-password` และ `/api/admins/auth-with-password`
