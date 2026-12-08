---
title: "JavaScript Hooks (mb_hooks)"
description: "Extend Microbase business logic with embedded Goja JavaScript hooks without recompiling Go."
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

- Supported lifecycle hooks: `onRecordBeforeCreate`, `onRecordAfterCreate`, `onRecordBeforeUpdate`, `onRecordAfterUpdate`, `onRecordBeforeDelete`, `onRecordAfterDelete`.
- Throwing an error inside a `Before*` hook aborts the mutation and returns an API error to the caller.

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

- **Routes & Auth Middleware (`v0.14.0+` Hardened)**: `routerAdd(method, path, handler, $apis.requireAuth("users"))` strictly verifies that the caller's token belongs to the `"users"` auth collection (superusers bypass automatically), `$apis.requireSuperuserAuth()` enforces `role == "superuser"`, and `e.auth.get("id")` resolves the authenticated record ID across all auth collections.
- **HTTP Error Constructors**: `BadRequestError`, `UnauthorizedError`, `ForbiddenError`, `NotFoundError` (returns PocketBase-compatible `{ status, code, message, data }` JSON).
- **App, Record & Outbound HTTP Helpers**: `e.app.findCollectionByNameOrId`, `e.app.findFirstRecordByFilter`, `e.app.findRecordsByFilter` (parameterized with `{:param}` placeholders and protected against stacked SQL / comment / `UNION` / system-table injection), `e.app.save`, `e.app.delete`, `e.record.get(...)`, `e.record.original()`, and `$http.send(...)` (protected by the outbound SSRF filter unless `ALLOW_PRIVATE_WEBHOOKS=true` is set).
- **Hook & Auth Aliases**: `onRecordAfterCreateSuccess`, `onRecordAfterUpdateSuccess`, `onRecordAfterDeleteSuccess`, `cronAdd(id, expr, fn)`, plus `/api/collections/_superusers/auth-with-password` and `/api/admins/auth-with-password`.
