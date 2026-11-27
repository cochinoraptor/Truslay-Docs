# Truslay Docs

Official documentation for **Truslay**, the sovereign trust layer for AI
agents: a local-first, 8-layer deterministic pipeline that decides whether an
agent's action is allowed *before* the tool call runs.

Built with [Docusaurus v3](https://docusaurus.io/) + TypeScript, served as
static files by Nginx, and deployed on-premise with **Dokploy**.

## Local development

```bash
npm install
npm run start      # http://localhost:3000
```

## Production build

```bash
npm run build      # static output in ./build
npm run serve      # preview the production build
npm run typecheck  # tsc --noEmit
```

## Container

```bash
docker build -t truslay-docs .
docker run --rm -p 8080:80 truslay-docs
# open http://localhost:8080
```

The image is a two-stage build: `node:20-alpine` compiles the site,
`nginx:alpine` serves `/app/build`. `nginx.conf` adds gzip, immutable caching
for hashed assets, a `404.html` fallback and baseline security headers.

## Deploy on Dokploy

1. **Create → Application** and select the `cochinoraptor/Truslay-Docs`
   repository and the `main` branch.
2. **Build Type: Dockerfile**, path `Dockerfile`, no build args required.
3. **Port: 80** (the Nginx container listens on 80).
4. **Health check:** path `/`, interval 30s (the image already ships a
   `HEALTHCHECK`).
5. **Domains:** add `docs.truslay.com` and enable HTTPS (Let's Encrypt through
   the Dokploy/Traefik router). Point the DNS `A`/`AAAA` record at the Dokploy
   host.
6. **Auto deploy:** enable the webhook so every push to `main` rebuilds.

No environment variables, database or volume is needed: the site is fully
static and has no runtime backend.

## Canonical content

The narrative here is the same one used by `truslay.com` and the SDK:

- Truslay is **not** a payment gateway (not Trustly) and **not** a
  probabilistic text filter.
- The 8 layers are deterministic and fail-closed.
- The SDK is the Sovereign Edge (layers 1–6); the Firewall is the Trust Core
  (layers 7–8).
- On-premise and air-gapped deployments keep layers 1–7 inside your perimeter.
