---
name: astro-site
description: Use when building or changing pages, components, layouts, styles, images or SEO in this Astro portfolio site (Anastasiia Kurdiukova executive portfolio).
---

# Astro site (this repo)

**Structure since the December 2026 upgrade:** `docs/design/sitemap.md` and `docs/launch-checklist.md` win over anything older below (one-page homepage, `/blog`, `#speaking` in About, Pinyon Script, skyline, case numbers).

Build the portfolio exactly as designed in `docs/`. Read before coding: `docs/design/sitemap.md`, `docs/design/style-guide.md`, `docs/design/design-brief.md`, and the copy in `docs/requirements/personal-website-structure.md`. Design boards for exact spacing and markup: `docs/design/canvas/*.dc.html` (reference only, not runnable).

## Versions (checked Dec 2026; re-check with `npm view <pkg> version` before upgrading)
- `astro` 7.5.x (Vite 8, Rust compiler, Sätteri Markdown by default)
- `@astrojs/cloudflare` 15.x (uses `cloudflare.config.ts` + `cf` CLI, not Wrangler)
- `@astrojs/markdoc`, `@astrojs/react` (for Keystatic admin only), `@astrojs/sitemap`
- Fonts: `@fontsource-variable/inter`, `@fontsource-variable/playfair-display`, `@fontsource/pinyon-script`
- Read the Astro v7 upgrade guide before copying older examples: `src/fetch.ts` is a reserved filename; `z` comes from `astro/zod`; collections live in `src/content.config.ts`.

## Rendering model
- `output: 'static'` (default). Every public page is prerendered HTML.
- Only `/api/contact` and Keystatic's `/keystatic` + `/api/keystatic/*` routes run on demand (`export const prerender = false` for the contact endpoint; the Keystatic integration injects its own).
- Ship no client JS by default. Allowed islands: mobile menu toggle, blog topic filter, contact form enhancement, Turnstile widget. Prefer a small inline `<script>` over a framework island.

## Project layout
```
src/
  content.config.ts         # collections: articles, cases, talks, timeline (see keystatic-content skill)
  content/                  # Keystatic-managed files (.mdoc / .yaml)
  styles/tokens.css         # CSS custom properties from style-guide.md
  styles/global.css         # reset, base type, focus styles, utilities
  layouts/BaseLayout.astro  # <head> (SEO props), Header, Footer, skip link
  components/               # Header, Footer, Hero, HighlightsBar, CaseCard, CaseList,
                            # ExpertiseGrid, Timeline, TalkCard, ArticleCard, CtaBand, Field
  pages/index.astro         # homepage sections with ids: impact, expertise, about (contains experience and speaking)
  pages/blog/index.astro
  pages/blog/[slug].astro   # only for articles without externalUrl
  pages/contact.astro
  pages/api/contact.ts      # see contact-form skill
public/                     # favicon, robots.txt, og default image
```

## Styling rules
- Plain CSS with custom properties named as in `docs/design/style-guide.md` (`--navy`, `--gold`, `--gold-text`, ...). Component styles in scoped `<style>` blocks.
- Gold `#D5AE67` never as text on light backgrounds; use `--gold-text` `#8A6A2E`.
- Content width 1200px, 8px grid, section padding 104px / 48px under 720px, radius 2px, shadow on hover only, 3px gold top rule on case cards.
- `:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }` on every interactive element.
- Pinyon Script appears once (hero name). Headings Playfair Display 500, everything else Inter.
- No horizontal overflow at 320px. Test 390, 768, 1024, 1440.

## Content rules
- All copy comes from the requirements doc or `src/content/`. Never invent figures, employers or credentials. Keep **[Assumption]**/**[Confirm]** items from the brief visible in a `TODO(confirm)` comment until signed off.
- Employer names render as text, not logos.
- Case 06 keeps its "projected" qualifier.
- Homepage features cases 01, 03, 07; Dorma (10) as supporting strip; others in the compact list.

## Navigation
- Header menu order: Home, Leadership & Impact, Expertise, About, Blog, Contact (button). Each label equals the H1/H2 of its target exactly (see `docs/design/sitemap.md` naming rule); mark the current item with `aria-current`. Footer repeats the same labels. Speaking lives inside About; keep the `#speaking` id for deep links.
- Use root-relative anchors (`/#impact`) so links work from subpages.
- Mobile menu: `<button aria-expanded aria-controls>`, closes on Escape and on link click, focus returns to the toggle.

## Images
- Use `astro:assets` `<Image>` / `<Picture>` with `formats={['avif','webp']}`, explicit `widths` and `sizes`.
- Hero background and portrait are separate assets in `src/assets/`. Hero image `loading="eager"` + `fetchpriority="high"`; everything below the fold lazy.
- Every meaningful image gets alt text; decorative skyline uses `alt=""`.

## SEO (every route)
- `BaseLayout` props: `title` (<60 chars), `description` (<155), `ogImage`, `canonical`.
- Emit Open Graph + Twitter card tags, `<link rel="canonical">`, `lang="en"`.
- `@astrojs/sitemap` with `site` set in `astro.config.mjs`; exclude `/keystatic` and `/api`.
- `robots.txt` disallows `/keystatic`.
- JSON-LD `Person` on the homepage (name, jobTitle, sameAs LinkedIn/Instagram).

## Accessibility
Semantic landmarks, one `h1` per page, logical heading order, skip link, visible focus, AA contrast, `prefers-reduced-motion` respected, form errors announced (see contact-form skill).

## Done means
`npm run build` passes with no warnings you introduced, `npm run check` (astro check) is clean, and the site-qa skill checks pass.
