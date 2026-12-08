---
title: JavaScript Hooks (mb_hooks)
description: Extend Microbase business logic with embedded Goja JavaScript hooks
  without recompiling Go.
slug: 0.13/dev/js-hooks
---

Place `*.js` (including `*.pb.js`) files in `./mb_hooks` (override with `--hooksDir`) to hook into record lifecycle events and mount custom HTTP routes using the embedded Goja JS runtime. If `./mb_hooks` does not exist, Microbase automatically falls back to `./pb_hooks` (and `./pb_migrations` if `./mb_migrations` does not exist).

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

* Supported lifecycle hooks: `onRecordBeforeCreate`, `onRecordAfterCreate`, `onRecordBeforeUpdate`, `onRecordAfterUpdate`, `onRecordBeforeDelete`, `onRecordAfterDelete`.
* Throwing an error inside a `Before*` hook aborts the mutation and returns an API error to the caller.

## PocketBase v0.23+ Compatibility (`v0.13.0+`)

Microbase supports common PocketBase v0.23+ hook patterns so existing `pb_hooks/*.pb.js` scripts migrate with minimal changes:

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

* **Routes & Auth Middleware**: `routerAdd(method, path, handler, $apis.requireAuth("users"))` / `$apis.requireSuperuserAuth()`, `e.bindBody(model)`, `e.json(status, data)`, `e.string(status, text)`, `e.auth`, `new DynamicModel({...})`, `new Record(col, data)`.
* **HTTP Error Constructors**: `BadRequestError`, `UnauthorizedError`, `ForbiddenError`, `NotFoundError` (returns PocketBase-compatible `{ status, code, message, data }` JSON).
* **App & Record Helpers**: `e.app.findCollectionByNameOrId`, `e.app.findFirstRecordByFilter`, `e.app.findRecordsByFilter`, `e.app.save`, `e.app.delete`, `e.record.get(...)`, `e.record.original()`.
* **Hook & Auth Aliases**: `onRecordAfterCreateSuccess`, `onRecordAfterUpdateSuccess`, `onRecordAfterDeleteSuccess`, `cronAdd(id, expr, fn)`, plus `/api/collections/_superusers/auth-with-password` and `/api/admins/auth-with-password`.
