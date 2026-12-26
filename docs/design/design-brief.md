# Anastasiia Kurdiukova · Executive portfolio · Design brief v1

Design canvas (private): https://claude.ai/artifact/Hy2e55b7YJiLQMh7Et58bA
Source: "Personal Website Structure" requirements doc + LinkedIn banner style reference.
Status: first version, kept for its reasoning. Structure, hero, cases and speaking were replaced by the December 2026 upgrade: see `sitemap.md` and `style-guide.md`.

## 1. Audiences and what each needs in 5 seconds
| Audience | Looks for | Where it is answered |
|---|---|---|
| Executive search partners, HR, hiring execs (primary) | Level, scope, employers, years, results, credentials | Hero, career-highlights bar, 3 case cards with headline figures, timeline, credentials card |
| Risk & compliance peers | Depth of expertise, how she works, thinking | How I help + Core expertise, case Remit/Action/Outcome, Blog |
| Event organisers (secondary) | Talk topics, audience fit, bio, enquiry path | #speaking (inside About) with 3 talks, third-person speaker bio, enquiry button → /contact?topic=speaking |

## 2. Page set (sitemap)
- `/` Homepage, one long page with anchors, in this order:
  1. Header (wordmark, menu: Home, Leadership & Impact, Expertise, About, Blog, Contact button). **[Decision, 16 Dec]** Speaking merged into About; no separate menu item. **[Decision, 16 Dec]** Navigation naming is 1:1: every menu label is exactly the H1 (page) or H2 (homepage section) it points to, with a descriptive line under it: Home, Leadership & Impact, Expertise, About, Blog, Contact. The current item is gold with an underline (`aria-current`).
  2. Hero: eyebrow (AI Governance | Risk Management | Compliance Transformation), H1, intro, buttons (View leadership & impact → #impact, Get in touch → /contact), circular portrait, script name used once
  3. Career highlights bar: Booking.com, J.P. Morgan, Mercedes-Benz Bank, Air France–KLM (text) + 3 metrics
  4. `#impact`: 3 lead cases (01 Booking.com B2B, 03 SberMarket, 07 Mercedes-Benz Bank), Dorma supporting strip (46%), "More selected work" list for cases 02, 04, 05, 06, 08, 09, KLM.ru
  5. `#expertise`: 4 "How I help" situations beside 5 Core expertise areas
  6. `#about`: first-person bio with links to `#experience` and `#speaking`, `#experience` timeline (reverse chronological), Education & credentials, Founder note (Playroom Nearby), then the `#speaking` sub-block on the skyline background: intro, 3 audience-specific talks, event photo/recording slot, short third-person speaker bio, Speaking enquiry button
  7. Blog preview (H2 "Blog"): 3 latest cards + "View all articles on the Blog"
  8. Contact CTA band, footer (nav repeat, LinkedIn, @pro_compliance)
- `/blog` Blog (H1 "Blog"): AI Risk Series first, topic filters (All, AI Risk Series, Enterprise risk & controls, Ethics & compliance), cards show title, date, topic, takeaway, destination (on this site / LinkedIn ↗). Follow block.
- `/blog/{slug}` Article template (680 px reading measure). Not drawn yet; uses header/footer + Playfair title, Inter body.
- `/contact` Contact (H1 "Contact", "Get in touch" as the line under it). Form per the doc; `?topic=speaking` preselects Speaking invitation and shows the event hint. Prototype on the canvas validates required fields, preserves input on error and shows success / delivery-failure states (toggle "simulateFailure" in Tweaks).
- Optional later: `/impact` with all 10 cases in full if the homepage list feels long.

## 3. Visual system
- Colours: deep navy #071022 (header/footer), midnight navy #0B1730 (dark sections), warm gold #D5AE67 (rules, primary buttons, accents on navy only), text gold #8A6A2E (labels on light, 4.6:1), off-white #F7F6F2 (reading sections), body #17243A, light text #F5F7FA, muted #4A566B, error #B42318.
- Gold #D5AE67 on off-white is 1.9:1, so it is never used for text on light backgrounds. **[Decision]** added #8A6A2E for that.
- Type: Playfair Display 500 for H1–H3; Inter 400/500/600 for body, nav, labels. Hero 60 px desktop / 38 px mobile; H2 42/30; body 17–18; eyebrow 12 px uppercase, tracking .22em. Pinyon Script for the signature name, hero only.
- Layout: 1,200 px content width, 8 px grid, 104 px section padding desktop / 48 px mobile, 2 px radius, 3 px gold top rule on case cards, shadow on hover only.
- Rhythm: navy hero → navy metrics → off-white impact → navy expertise → off-white about → skyline speaking (still part of About) → off-white blog preview → navy CTA/footer.
- Background: skyline + dotted globe is a generated placeholder SVG. **[Confirm]** final background photo (licensed, separate from portrait), exported as AVIF/WebP at 1600/2400 px with a dark overlay in CSS.

## 4. Assumptions
- **[Assumption]** Bio stays first person as the doc asks; the speaker bio is third person (like the Miriam Vogel reference) so organisers can copy it.
- **[Assumption]** Case 01 headline figure is "1 view" (consolidated risk register) because the doc gives no number for it; SberMarket uses "0 → 1". Replace if a disclosable figure exists.
- **[Assumption]** Non-featured cases are a compact list on the homepage instead of a separate page, to keep the doc's route list.
- **[Assumption]** Blog cards are placeholders until the first 2–3 LinkedIn article URLs are provided.
- **[Assumption]** LinkedIn profile URL is a placeholder (linkedin.com).
- **[Assumption]** Domain: the doc comment prefers a short name; anastasia-risk-compliance.com (or .eu) noted as free. Note the spelling "anastasia" differs from "Anastasiia". .eu needs an EU resident or organisation as registrant.

## 5. Confirm before publishing
Portrait and background assets; contact inbox; which employer names, integration details, inspection findings and figures (30%, 46%, multimillion-euro projected) may be disclosed; exact CIA credential wording; first blog links; LinkedIn URL; domain choice and who manages DNS/hosting.

## 6. Recommended tech stack
**Recommendation: Astro (v7) static site + Keystatic CMS + Cloudflare Pages/Workers.**
- Astro: ships static HTML with near-zero JS, great Lighthouse/SEO, built-in image optimisation (responsive sizes, lazy loading), sitemap integration, per-route title/description/Open Graph.
- Content: Astro content collections with a typed schema for articles: title, slug, date, category, summary, body (MDX) or externalUrl, ogImage. Case studies, talks and timeline as YAML/JSON collections so text edits never touch layouts.
- Editing: Keystatic (git-based, free, admin UI at /keystatic) so the owner can add a post or a LinkedIn link from the browser; every edit is a git commit and triggers a rebuild. Alternative: Decap CMS.
- Contact form: one Cloudflare Worker/Pages Function endpoint: server-side validation, Cloudflare Turnstile spam check (free), rate limit, sends via Resend (or Postmark) to the inbox with Reply-To = visitor. Credentials and inbox stay in environment secrets. Returns success only after the mail API accepts.
- Hosting/DNS: Cloudflare (free tier covers this site), HTTPS, preview deployments per branch. Privacy-friendly analytics (Cloudflare Web Analytics or Plausible), no cookie banner needed.
- Styling: plain CSS with custom properties from the tokens above (or Tailwind v4 if the developer prefers). Fonts self-hosted via Fontsource.
- QA: Playwright smoke tests for anchors, menu, form paths; axe accessibility check; Lighthouse CI.
- Alternative stack: Next.js on Vercel with Sanity CMS. More flexible but heavier and more moving parts than this portfolio needs.
