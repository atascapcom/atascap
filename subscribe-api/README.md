# subscribe-api

Newsletter signup endpoint for atascap.com. The site is static (GitHub Pages) and
cannot hold the Resend API key, so this service sits in front of Resend and owns
the double opt-in flow.

```
POST /subscribe   form post from the site → emails a signed confirmation link
GET  /confirm     that link → adds the contact to the Resend audience
GET  /health      liveness probe
```

No database: the confirmation link is an HMAC of the address itself, so the
audience only ever contains confirmed addresses. No npm dependencies either —
only Node built-ins.

## Local

```bash
npm test    # token signing/expiry/tampering tests (from the repo root)
```

```bash
cd subscribe-api && cp .env.example .env   # fill it in, then:
set -a && source .env && set +a && node server.mjs
```

## Deployment

Runs as a Docker container behind an HTTPS reverse proxy. Server details are
kept outside this repository.

## Secrets

`.env` lives only on the server and is gitignored. This repo is public — never
commit a filled-in copy. See `.env.example` for the required values.
