# Tech stack

**Recommendation: Astro static site + Keystatic (git-based CMS) + Cloudflare Workers (static assets).**
Status: implemented. Versions checked Dec 2026: astro 7.5, @astrojs/cloudflare 15, @keystatic/astro 6 / @keystatic/core 0.6. Verify before `npm create astro`.

## Why this stack (mapped to the requirements)
| Requirement (from the doc) | How the stack meets it |
|---|---|
| Fast, indexable portfolio | Astro renders static HTML with near-zero JavaScript; good Core Web Vitals and SEO out of the box. |
| Owner can add/edit blog posts without changing layouts | Keystatic gives a browser admin at `/keystatic` with forms for each post. Layouts live in code and are never touched by edits. |
| Store title, slug, date, category, summary, body **or** external URL, social preview metadata | Astro content collection with a typed (Zod) schema; Keystatic writes Markdoc/MDX + frontmatter into the repo that matches it. |
| Articles can be read on the site, with the LinkedIn original credited | Every article has a page at `/insights/{slug}`; `originalUrl` adds the credit. |
| Unique title/description per route, social previews, sitemap | Per-page `<head>` props, `@astrojs/sitemap`. |
| Compressed, responsive, deferred images | `astro:assets` `<Image>`/`<Picture>` (AVIF/WebP, `srcset`, lazy loading). |
| Server-side form handler, spam check, rate limit, secrets out of the browser, Reply-To visitor | An on-demand Astro endpoint (`/api/contact`) running in the same Cloudflare Worker: server validation, Turnstile, rate limiting, send via Resend (or Postmark) with Reply-To; success shown only after the mail API accepts. |

## Why Keystatic for editing
- **Content stays in git.** Posts are Markdown/YAML files in this repository. No database, no separate CMS account, no vendor lock-in; every edit is a commit and triggers a rebuild.
- **Fits the content volume.** Most blog items are a title, date, takeaway and a LinkedIn link. A hosted headless CMS (Sanity, Contentful, Storyblok) adds an account, an API, webhooks and possibly a bill for a handful of entries a month.
- **Free and first-class with Astro.** Official Astro integration (`@keystatic/astro`), documented in the Astro CMS guides.
- **Non-developer friendly.** Anastasiia gets forms with field validation instead of editing Markdown on GitHub.

### Trade-offs to know
- In production, Keystatic's GitHub mode needs the editor to sign in with a **GitHub account** that has access to the repo, plus a one-time GitHub App setup.
- The `/keystatic` admin and its API routes need on-demand rendering, so the Astro build uses the Cloudflare adapter (public pages stay prerendered/static).
- Simpler fallback: plain Markdown files edited in GitHub's web editor (zero setup, less friendly). Alternative CMS: Decap CMS (also git-based, older UI).

## Rest of the stack
- **Hosting/DNS:** one Cloudflare Worker with static assets via `@astrojs/cloudflare` v15 (configured in `cloudflare.config.ts`, deployed with the new `cf` CLI, not Wrangler). Free tier, HTTPS. GitHub Actions tests every pull request and deploys each merge to `main`. Details: `.claude/skills/cloudflare-deploy/`.
- **Analytics:** Cloudflare Web Analytics or Plausible; cookieless, no consent banner needed.
- **Styling:** plain CSS with custom properties from `design/style-guide.md` (Tailwind v4 acceptable if preferred). Fonts self-hosted via Fontsource.
- **Content model:** collections for `articles`, `cases`, `initiatives`, `expertise`, `talks`, `timeline` (YAML for all but articles) so copy edits never touch components.
- **QA:** Playwright smoke tests (anchors, menu, `?type=speaking`, form success/error paths), axe accessibility checks, Lighthouse CI.

## Alternative
Next.js on Vercel with Sanity CMS: more flexible (previews, rich editorial workflows) but heavier, more services and more JavaScript than this portfolio needs.

## Secrets (environment, never in git)
`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `TURNSTILE_SECRET_KEY`, Keystatic GitHub App credentials (`KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`).
