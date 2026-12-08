---
title: "OAuth2 & OIDC Providers"
description: "Configure Google, Discord, and custom OIDC login with PKCE/state validation and claim mapping."
---

Microbase supports **Google**, **Discord**, and **Custom OIDC** providers.

## Config-First Credentials (`microbase.conf`)

Keep client secrets out of PostgreSQL by setting them in `microbase.conf`:

```dotenv
OAUTH_GOOGLE_CLIENT_ID=your-google-client-id
OAUTH_GOOGLE_CLIENT_SECRET=your-google-client-secret
OAUTH_DISCORD_CLIENT_ID=your-discord-client-id
OAUTH_DISCORD_CLIENT_SECRET=your-discord-client-secret
OAUTH_OIDC_CLIENT_ID=your-oidc-client-id
OAUTH_OIDC_CLIENT_SECRET=your-oidc-client-secret
OAUTH_OIDC_ISSUER_URL=https://idp.example.com
```

## OAuth2 Flow

1. Fetch enabled providers via `GET /api/collections/users/auth-methods`.
2. Redirect the user to the provider's authorization URL with state & PKCE verifier.
3. Exchange the authorization code via `POST /api/collections/users/auth-with-oauth2`.

> **Security (`v0.14.0+`):**
> - **Mandatory S256 PKCE**: Every OAuth2/OIDC authorization flow (`google`, `discord`, `oidc`) automatically generates a single-use cryptographic `state` and an RFC 7636 `S256` PKCE `code_challenge` / `code_verifier`.
> - **Pre-Account Takeover Prevention**: Redirect URIs are validated against configured `AppURL` and `CORS_ORIGINS` allowlists, external providers must confirm `email_verified: true` before auto-linking an existing password-backed account, and every newly provisioned OAuth user receives a unique 50-char `token_key` for instant session revocation.
