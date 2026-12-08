---
title: Installation & Quick Start
description: Install Microbase via prebuilt binary, Docker, or source build, and
  create your first Superuser with Setup OTP.
slug: 0.13/guides/installation
---

Microbase ships as a **single static Go binary** with an embedded Svelte 5 Admin UI at `/_/`, backed by PostgreSQL (`pgvector`).

## Option 1: Prebuilt Binary

Download the archive for your OS/architecture from [GitHub Releases](https://github.com/techasit5415/microbase/releases/latest):

```bash
# Linux amd64 example
curl -L -o microbase.zip https://github.com/techasit5415/microbase/releases/latest/download/microbase_0.12.18_linux_amd64.zip
unzip microbase.zip
chmod +x microbase
```

## Option 2: Docker

```bash
docker pull ghcr.io/techasit5415/microbase:latest
```

## Option 3: Build from Source

Requires Go 1.24+ and Node.js 24+:

```bash
git clone https://github.com/techasit5415/microbase.git
cd microbase
cd ui && npm ci && npm run build && cd ..
CGO_ENABLED=0 go build -trimpath -o microbase ./cmd/server
```

## First Run & Superuser Setup

Start Microbase:

```bash
./microbase
```

1. On first run without an existing `microbase.conf`, Microbase automatically creates `microbase.conf` (mode `0600`) with freshly generated `JWT_SECRET` and `ENCRYPTION_KEY`.
2. When `_superusers` is empty, Microbase prints a bordered **8-digit Setup OTP** (valid for 5 minutes) in the server terminal.
3. Open `http://localhost:3000/_/` and enter your email, password (min 8 characters), and Setup OTP.
4. Or create a superuser directly via CLI:

```bash
./microbase superuser upsert admin@example.com "StrongPassword123!"
```
