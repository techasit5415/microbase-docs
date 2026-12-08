---
title: "Hardening & Encryption at Rest"
description: "Defense-in-depth protections built into Microbase: AES-256-GCM encryption, HttpOnly cookies, CSRF guard, anti-IP-spoofing, and SSRF protection."
---

Microbase applies defense-in-depth security controls out of the box:

- **AES-256-GCM Secrets at Rest (`ENCRYPTION_KEY`)**: All database-stored secrets (SMTP password, S3 secret key, Redis URL, OAuth client secrets, Webhook tokens/secrets) are encrypted with `enc:v1:...` before writing to PostgreSQL.
- **Admin UI Cookie + CSRF Guard**: Superuser sessions use `HttpOnly; SameSite=Strict` cookies (`mb_admin_token`) instead of `localStorage`, paired with `X-Requested-With: Microbase` CSRF verification on state-changing requests.
- **Anti-IP-Spoofing (`TrustedProxy.TrustedCIDRs`)**: Uses `echo.ExtractIPDirect()` (`RemoteAddr`) by default; `X-Forwarded-For` / `X-Real-IP` headers are only accepted when the direct peer matches `trusted_cidrs` (or a private/loopback reverse proxy), and forwarded chains are parsed **right-to-left** to prevent leftmost IP spoofing (`v0.14.0+`).
- **Record-Level File BOLA Protection & Session-Bound File Tokens (`v0.14.0+`)**: File downloads (`GET /api/files/:filename` and `GET /api/files/:collection/:recordId/:filename`) verify the caller against the owning record's `view` API rule, and short-lived `?token=` file tokens are re-verified against live sessions (`token_key`) so deleted/rotated accounts lose file access immediately.
- **Constant-Time Login & Field Constraint Enforcement (`v0.14.0+`)**: Non-existent login emails execute a dummy **Argon2id** derivation to prevent timing-based user enumeration, non-superusers cannot overwrite `email` directly via generic `PATCH` (and must supply `oldPassword` to rotate passwords), and server-side schema constraints (`select` `values`, `min`/`max`, regex `pattern`, `only_int`, `only_domains`/`except_domains`) are strictly enforced on both `/records` and `/register`.
- **SSRF & JS Hook Isolation**: Outgoing Webhook, Cron, and Goja JS Hook `$http.send()` calls resolve DNS and block loopback, RFC1918 private networks, link-local (`169.254.169.254`), and multicast targets by default. JS Hook `$apis.requireAuth("collection")` enforces collection-scoped tokens and `findRecordsByFilter` rejects stacked SQL statements, SQL comments, `UNION`, and system-table probing (`v0.14.0+`).
- **Supply-Chain & CI Hardening (`v0.14.0+`)**: Self-updater supports detached **Ed25519** code signature verification (`checksums.txt.sig` via `UPDATE_SIGNING_PUBLIC_KEY`), all GitHub Actions are pinned to immutable 40-char commit SHAs, and CI runs `govulncheck` + `npm audit --audit-level=high` on every push and weekly schedule.
