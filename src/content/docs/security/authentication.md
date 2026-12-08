---
title: "Authentication, JWT & OTP"
description: "User registration, password login, JWT refresh & instant revocation, OTP login, password reset, and impersonation."
---

Auth collections (such as the built-in `users` collection) expose a full suite of authentication endpoints automatically.

## Auth Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/collections/users/records` | Register a new user |
| `POST` | `/api/collections/users/auth-with-password` | Login with email/password → returns JWT + record |
| `POST` | `/api/collections/users/auth-refresh` | Refresh JWT token |
| `POST` | `/api/collections/users/request-otp` | Request a one-time login code |
| `POST` | `/api/collections/users/auth-with-otp` | Verify OTP (brute-force attempt limited) |
| `POST` | `/api/collections/users/request-password-reset` | Request password reset email |
| `POST` | `/api/collections/users/confirm-password-reset` | Confirm new password |
| `POST` | `/api/collections/users/request-verification` | Send email verification link |
| `POST` | `/api/collections/users/impersonate/:id` | Impersonate user (Superuser only) |

## Instant JWT Session Revocation & Password Rotation (`v0.14.0+`)

Every issued JWT embeds a fingerprint of the account's `token_key` (for auth collections) or `password_hash` (for superusers):
- Changing or resetting a password automatically rotates `token_key` and **immediately invalidates** all previously issued Bearer JWTs, short-lived File Tokens, and active **SSE Realtime** streams.
- Non-superusers cannot overwrite `email` or `verified` directly via `PATCH /api/collections/:name/records/:id`. Updating `password` as an authenticated record owner requires supplying the matching `oldPassword`.
- Failed logins against non-existent emails execute a constant-time dummy Argon2id derivation to prevent timing-based account enumeration.
- All superuser login aliases (`/api/superusers/login`, `/api/collections/_superusers/auth-with-password`, `/api/admins/auth-with-password`) share a single strict rate-limit bucket.
