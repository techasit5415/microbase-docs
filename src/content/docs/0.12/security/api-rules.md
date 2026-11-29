---
title: API Rules & Access Control
description: Configure list, view, create, update, and delete rules with
  @request.auth macros and copy-paste recipes.
slug: 0.12/security/api-rules
---

Every collection defines 5 independent rules: `list_rule`, `view_rule`, `create_rule`, `update_rule`, and `delete_rule`.

## Rule Values

| Value | Meaning |
|---|---|
| `null` (locked) | **Superusers only** (secure default) |
| `""` (empty string) | **Public** — anyone can access without logging in |
| Expression (e.g. `owner = @request.auth.id`) | Allowed only for matching records (compiled to parameterized SQL `WHERE`) |

## Built-in Macros

* `@request.auth.id` — Authenticated user ID (empty if guest)
* `@request.auth.email` — Authenticated user email
* `@request.auth.role` — Role (`user` or `superuser`)
* `@request.auth.verified` — Email verification boolean

## Common Recipes

* **Public read, owner write:**
  * `list_rule`: `""`
  * `view_rule`: `""`
  * `create_rule`: `@request.auth.id != ""`
  * `update_rule`: `owner = @request.auth.id`
  * `delete_rule`: `owner = @request.auth.id`
* **Published items or own drafts:**
  * `list_rule`: `status = "published" || author = @request.auth.id`
* **Verified users only:**
  * `create_rule`: `@request.auth.id != "" && @request.auth.verified = true`
