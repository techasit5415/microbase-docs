---
title: "JavaScript Hooks (mb_hooks)"
description: "เขียน Business Logic เสริมด้วย Embedded Goja JavaScript Hooks โดยไม่ต้องคอมไพล์ Go ใหม่"
---

วางไฟล์ `*.js` ใน `./mb_hooks` (เปลี่ยนโฟลเดอร์ได้ด้วย `--hooksDir`) เพื่อดักจับ lifecycle events ของ records

```js
onRecordBeforeCreate("posts", (e) => {
  if (!e.record.slug && e.record.title) {
    e.record.slug = e.record.title.toLowerCase().replace(/\s+/g, "-");
  }
});

onRecordAfterCreate("orders", (e) => {
  $log.info("Order created", { id: e.record.id });
});
```

- รองรับ: `onRecordBeforeCreate`, `onRecordAfterCreate`, `onRecordBeforeUpdate`, `onRecordAfterUpdate`, `onRecordBeforeDelete`, `onRecordAfterDelete`
- หาก `throw` error ใน `Before*` hook ระบบจะยกเลิกการบันทึกและส่ง error กลับไปยัง client ทันที
