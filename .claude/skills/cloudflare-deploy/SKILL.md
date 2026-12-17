---
name: cloudflare-deploy
description: Use when configuring, deploying or troubleshooting hosting for this Astro portfolio on Cloudflare Workers: cloudflare.config.ts, the cf CLI, secrets, auto-deploys from git, previews, custom domain, analytics.
---

# Cloudflare deploy (this repo)

The site is an Astro static build plus a few on-demand routes, deployed as **one Cloudflare Worker with static assets** through `@astrojs/cloudflare`. (Older guides say "Cloudflare Pages"; the current adapter targets Workers.)

## Tooling (checked Dec 2026)
- `@astrojs/cloudflare` v15 uses `@cloudflare/vite-plugin` v2 and the new **`cf` CLI**. Wrangler config files (`wrangler.toml/json/jsonc`) are **not** used: the build fails if one exists without `cloudflare.config.ts`.
- Install: `npx astro add cloudflare` and `npm i -D cf`.
- Build output: `.cloudflare/output/v1/` (gitignore `.cloudflare/`, `.dev.vars`, `.secrets`).
- Old examples using `wrangler deploy`, `Astro.locals.runtime.env` or `configPath` are outdated: use `cf deploy` and `import { env } from 'cloudflare:workers'`.

## As built in this repo (wins over the general notes below)
- Deploys run from `.github/workflows/deploy.yml` on push to `main`, not from Workers Builds. There are no preview deploys.
- Production secrets are **not** declared in `cloudflare.config.ts`: a declared secret without a value blocks every deploy. They are set in the dashboard as type Secret, and deploys keep them. Locally, names found in `.dev.vars` are declared automatically.
- `CONTACT_FROM_EMAIL` is a dashboard secret too. `SITE_DOMAIN` (GitHub variable) sets both the canonical host and the custom domain.
- Security headers and the `workers.dev` noindex are in `public/_headers`; there is no middleware.
- The owner's steps are in `docs/cloudflare-setup.md`.

## `cloudflare.config.ts`
```ts
import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'anastasiia-portfolio',
    compatibilityDate: '2026-12-01',          // bump deliberately, not on every deploy
    env: {
      CONTACT_LIMITER: bindings.rateLimit({ namespace: '1001', simple: { limit: 5, period: 60 } }),
      CONTACT_FROM_EMAIL: bindings.text('Website <contact@DOMAIN>'),
      RESEND_API_KEY: bindings.secret(),
      TURNSTILE_SECRET_KEY: bindings.secret(),
      CONTACT_TO_EMAIL: bindings.secret(),
      KEYSTATIC_GITHUB_CLIENT_ID: bindings.secret(),
      KEYSTATIC_GITHUB_CLIENT_SECRET: bindings.secret(),
      KEYSTATIC_SECRET: bindings.secret(),
    },
  },
});
```
Astro also provisions a `SESSION` KV binding automatically when sessions are used; this site should not need sessions.

## Secrets
- Never commit values. Local dev: `.dev.vars`. Deploy: `npx cf deploy --secrets-file .secrets` (file is gitignored and deleted after use), or set them in the dashboard under the Worker's Settings → Variables and secrets.
- Public build-time values (`PUBLIC_TURNSTILE_SITE_KEY`, `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`) go in the build environment, not as Worker secrets.
- Ask Eugene for every secret value. Never print them in logs, commits or chat.

## Commands
```sh
npm run dev           # astro dev, runs in workerd with bindings from cloudflare.config.ts + .dev.vars
npm run build
npm run preview       # astro preview against the built Worker
npx cf deploy         # production deploy (requires cf login / API token)
```
Deploying to production is outward-facing: confirm with Eugene before running `cf deploy` against the production Worker or changing DNS.

## Continuous deploys
- Connect the GitHub repo to the Worker in the Cloudflare dashboard (Workers Builds) so pushes to `main` deploy production and other branches get preview URLs. Build command `npm run build`; deploy command per current Cloudflare docs for `cf` (verify; this changed in 2026).
- Keystatic GitHub-mode saves are commits to `main`, so they deploy automatically.
- Preview URLs must not be indexed: send `X-Robots-Tag: noindex` on non-production hostnames (middleware check on `url.hostname`).

## Domain, HTTPS, email DNS
- Add the custom domain to the Worker (Settings → Domains & Routes). Domain choice is still **[Confirm]** in the design brief.
- Redirect `www` ↔ apex to one canonical host; set the same host as `site` in `astro.config.mjs`.
- Add Resend's SPF/DKIM (and a DMARC record) in Cloudflare DNS for the sending domain.

## Analytics and headers
- Cloudflare Web Analytics (cookieless; enable on the domain, no script needed when proxied). No cookie banner required.
- Security headers via middleware or `public/_headers`: `Content-Security-Policy` allowing `challenges.cloudflare.com` for Turnstile (script-src and frame-src), `Referrer-Policy: strict-origin-when-cross-origin`, `X-Content-Type-Options: nosniff`, `Permissions-Policy` minimal. Keystatic admin may need a looser CSP on `/keystatic` only.
- Long cache for hashed `/_astro/*` assets (the adapter sets sensible defaults; don't override without reason).

## Troubleshooting
- Build fails mentioning Wrangler: run `npx cf migrate --bundler vite` and delete the old file.
- `env.X` undefined in dev: missing from `.dev.vars` or `cloudflare.config.ts`.
- Node built-ins: Workers support `node:` modules via compatibility flags; prefer Web APIs (`fetch`, `crypto.randomUUID`).
