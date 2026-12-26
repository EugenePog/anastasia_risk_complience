---
name: site-qa
description: Use before calling any change to this portfolio site done, before a release, or when asked to test it: Playwright smoke tests, accessibility (axe), Lighthouse budgets and the launch acceptance list.
---

# Site QA (this repo)

**Since the December 2026 upgrade** the routes and expected content are those in `docs/design/sitemap.md` and `tests/site.spec.ts`; they win over the lists below. Without Playwright's own browser, set `CHROMIUM_PATH` to an installed Chrome.

## Tooling
- `@playwright/test` with projects for mobile 390×844, tablet 768×1024, desktop 1440×900 (Chromium + WebKit).
- `@axe-core/playwright` for accessibility.
- Lighthouse CI (`@lhci/cli`) against `npm run preview`.
- `astro check` for types; optionally `lychee` or `linkinator` for links.
Scripts: `npm run test:e2e`, `npm run test:a11y`, `npm run lhci`.

## Smoke tests (tests/e2e/)
1. Home loads; exactly one `h1`; hero buttons go to `#impact` and `/contact`.
2. Every header link works from `/`, `/blog`, `/contact` (subpage section links resolve to `/#…`).
3. Mobile menu: opens, `aria-expanded` toggles, Escape closes, focus returns.
4. Three featured case cards (01, 03, 07) each show org, headline figure, remit/action/outcome.
5. `/blog`: AI Risk Series first; topic filter works and is keyboard operable; external cards point to their URL with a ↗ label; internal cards resolve to a 200 `/blog/{slug}`.
6. `/contact?topic=speaking` preselects Speaking invitation and shows the event hint.
7. Contact form (Turnstile test keys, Resend mocked via `page.route('**/api/contact')` or a dev flag):
   valid → success only after 200; missing each required field → inline error + input kept; invalid email; delivery failure (502) → failure message + input kept; 429 → rate-limit message.
8. Footer LinkedIn and Instagram (@pro_compliance_blog) links present and `https`.
9. No horizontal scroll at 320 px (`document.documentElement.scrollWidth <= innerWidth`).
10. `/keystatic` and `/api/*` are excluded from `sitemap-index.xml`; `robots.txt` disallows `/keystatic`.

## Accessibility
- axe: zero serious/critical violations on `/`, `/blog`, one article, `/contact` (also with errors shown).
- Keyboard-only pass: tab order follows layout, focus always visible (gold outline), skip link works.
- Contrast: gold `#D5AE67` never on light backgrounds as text.
- `prefers-reduced-motion: reduce` disables non-essential motion.

## Performance budgets (Lighthouse, mobile)
Performance ≥ 95, Accessibility 100, Best Practices ≥ 95, SEO 100. LCP < 2.0 s, CLS < 0.05, total JS on `/` < 30 KB.

## SEO checks
Unique `<title>` and meta description per route; canonical; OG image renders; JSON-LD `Person` valid; `lang="en"`.

## Launch acceptance (from the requirements doc)
Check homepage, blog, contact at mobile/tablet/desktop; header links and anchors; article destinations; LinkedIn and Instagram; keyboard nav; menu; speaking preselection; submit valid and invalid entries; **verify real delivery to the receiving inbox and the error path** on the production deploy (with Eugene's OK, since it sends real mail).
Before publishing confirm with Eugene: portrait/background assets, inbox, approved employer metrics, first blog links, exact CIA wording, domain and DNS owner.

## Reporting
State what ran and what failed with the output. Re-run only failing tests while fixing. Don't skip or weaken a test to go green.
