# Anastasiia Kurdiukova · Executive portfolio website

English-language executive portfolio site for Anastasiia Kurdiukova, Global Risk & Governance Leader (AI governance, enterprise risk, regulatory strategy, corporate integrity).

**Status:** built and tested locally. Next: [docs/cloudflare-setup.md](docs/cloudflare-setup.md) to put it online, then [docs/launch-checklist.md](docs/launch-checklist.md).

## Run it
Needs Node 24.22 or newer (`brew upgrade node`).

```sh
npm install
cp .env.example .env && cp .dev.vars.example .dev.vars   # test keys for the contact form
npm run dev        # http://localhost:4321, shows draft articles
npm run cms        # content editor at http://127.0.0.1:4321/keystatic
npm run check      # types
npx playwright install chromium   # once, before the first test run
npm test           # pages, accessibility, contact form
npm run build && npm run preview  # the live version, locally
```

## How a change goes live
Branch → pull request (built and tested) → merge into `main` → tested again and deployed to Cloudflare by [.github/workflows/deploy.yml](.github/workflows/deploy.yml).

## Docs
| Path | What |
|---|---|
| [docs/requirements/personal-website-structure.md](docs/requirements/personal-website-structure.md) | Business requirements and all site copy (Markdown copy of the original `.odt`) |
| [docs/requirements/website-upgrade-developer-requirements.md](docs/requirements/website-upgrade-developer-requirements.md) | December 2026 upgrade (text copy of the `.docx`). Wins over the first document |
| [docs/design/design-brief.md](docs/design/design-brief.md) | Design brief v1: audiences, page set, visual system, assumptions, items to confirm |
| [docs/design/sitemap.md](docs/design/sitemap.md) | Routes, navigation, old links |
| [docs/design/style-guide.md](docs/design/style-guide.md) | Design tokens: colour, type, layout, imagery |
| [docs/design/canvas/](docs/design/canvas/) | Design canvas board source (reference markup) |
| [docs/tech-stack.md](docs/tech-stack.md) | Recommended stack (Astro + Keystatic + Cloudflare) and why |
| [docs/cloudflare-setup.md](docs/cloudflare-setup.md) | Cloudflare, Turnstile, Resend and domain, step by step on free plans |
| [docs/launch-checklist.md](docs/launch-checklist.md) | Open items and where to change them |
| [docs/editing-guide.md](docs/editing-guide.md) | How to add articles |
| [docs/assets/](docs/assets/) | Style reference (LinkedIn banner) |

## Claude skills (`.claude/skills/`)
| Skill | Use for |
|---|---|
| `web-designer` | Design phase: IA, visual system, page designs (produced v1) |
| `astro-site` | Pages, components, styles, images, SEO, accessibility |
| `keystatic-content` | Content schema (articles, cases, talks, timeline) and owner editing |
| `contact-form` | /contact page and /api/contact (validation, Turnstile, rate limit, Resend) |
| `cloudflare-deploy` | Workers config, cf CLI, secrets, auto-deploys, domain, headers |
| `site-qa` | Playwright, axe, Lighthouse and launch acceptance checks |

## Before launch
See [docs/launch-checklist.md](docs/launch-checklist.md).
