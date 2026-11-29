---
title: การ Deploy (Docker & systemd)
description: วิธี Deploy Microbase ขึ้น Production ด้วย Docker Compose, Linux
  systemd และ Reverse Proxy (Caddy / Nginx)
slug: th/0.12/guides/deployment
---

## Docker Compose (PostgreSQL + pgvector)

```yaml
services:
  postgres:
    image: pgvector/pgvector:pg16
    restart: unless-stopped
    environment:
      POSTGRES_USER: microbase
      POSTGRES_PASSWORD: change_me_strong_password
      POSTGRES_DB: microbase
    volumes:
      - pgdata:/var/lib/postgresql/data

  microbase:
    image: ghcr.io/techasit5415/microbase:latest
    restart: unless-stopped
    depends_on:
      - postgres
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgres://microbase:change_me_strong_password@postgres:5432/microbase?sslmode=disable
      JWT_SECRET: replace-with-openssl-rand-hex-32
      ENCRYPTION_KEY: replace-with-openssl-rand-hex-32
      CORS_ORIGINS: https://app.example.com
    volumes:
      - mb_storage:/app/storage
      - mb_backups:/app/backups

volumes:
  pgdata:
  mb_storage:
  mb_backups:
```

## รันเป็น Linux `systemd` Service

```ini
[Unit]
Description=Microbase BaaS
After=network.target postgresql.service

[Service]
Type=simple
User=microbase
Group=microbase
WorkingDirectory=/opt/microbase
ExecStart=/opt/microbase/microbase serve --config /etc/microbase/microbase.conf
Restart=on-failure
RestartSec=3

[Install]
WantedBy=multi-user.target
```

## Reverse Proxy (Caddy / Nginx)

### Caddy

```ini
api.example.com {
    reverse_proxy 127.0.0.1:3000
}
```

### Nginx (รองรับ SSE Realtime ไม่โดน buffer)

```nginx
location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_buffering off;
    proxy_read_timeout 3600s;
}
```
