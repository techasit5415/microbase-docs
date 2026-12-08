---
title: "Self-Update & Dry-Run"
description: "Check for new GitHub Releases, verify SHA-256 checksums with dry-run, and atomically update Microbase from Admin UI or CLI."
---

Microbase includes a **fail-closed self-updater** available in both the **Admin UI** (`Settings → Application → System Update`) and the **CLI**.

## How Verification Works (Fail-Closed)

Every update — whether dry-run or live — performs strict verification before touching your executable:
1. Queries GitHub Releases (with a 5-minute cache and automatic web-redirect fallback if `api.github.com` returns HTTP 403/429).
2. Downloads the OS/architecture archive and `checksums.txt`.
3. Computes the **SHA-256** digest and aborts immediately if `checksums.txt` is missing or the digest does not match.
4. *(Optional, `v0.14.0+`)* When `UPDATE_SIGNING_PUBLIC_KEY` (32-byte Ed25519 public key in hex or base64) is set, downloads `checksums.txt.sig` and verifies the detached **Ed25519 cryptographic signature** before extracting the archive.
5. Extracts the binary and validates its native executable header (ELF, Mach-O, or Windows PE).
6. Verifies write permission to the running executable path.

## Dry-Run Verify (Safe Pre-Flight Check)

Test the entire download and SHA-256 verification flow **without modifying the running binary**:

```bash
./microbase update --dry-run
./microbase update --dry-run --to v0.14.0
```

Or click **Dry-Run Verify** in **Settings → Application → System Update**.

## Applying an Update

```bash
# Check only
./microbase update --check

# Update to latest release
./microbase update

# Update or rollback to a specific tag
./microbase update --to v0.14.0
```

After updating from the **Admin UI**, Microbase automatically performs a graceful shutdown and **self-restarts** in-place (`syscall.Exec` on Linux/macOS with the same PID, or spawning the new binary on Windows), while the Admin UI polls `/health` and reloads automatically once the new version is online.

When updating via CLI, restart Microbase (`systemctl restart microbase` or re-run `./microbase`) to activate the new version.
