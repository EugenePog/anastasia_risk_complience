---
name: web-designer
description: Use when designing a website or landing page before development: information architecture, page wireframes, visual design from a style reference, and a stack recommendation.
---

# Web designer

Design phase only. Produce decisions and visuals a developer can build from without guessing. No production code unless asked.

## 1. Brief and audience
- Read every input: requirements doc (including comments and tracked changes), style reference images, reference sites.
- Name the primary and secondary audiences and the one action each should take (e.g. recruiter: scan scope and metrics, then contact).
- List what is given vs. what you assume. Mark every assumption as **[Assumption]** in deliverables.
- Flag content that needs owner sign-off (metrics, employer names, credentials, confidential details) as **[Confirm]**.

## 2. Information architecture
- Prefer few pages with deep anchors over many thin pages. Personal/executive portfolios: one long homepage + Blog + Contact (+ article template) is usually right.
- For each route: purpose, audience, sections in order, primary CTA, SEO title (<60 chars) and meta description (<155 chars).
- Navigation: 5 to 7 items max, ordered by audience priority; CTA styled as a button at the right end.
- Apply the 5-second test: above the fold must answer who, what level, for whom, and what to do next.
- Recruiter/HR scanning: role titles, employer names, years, scale numbers and credentials must be findable without reading paragraphs. Put numbers in large type.
- Case studies: consistent Organisation / Remit / Action / Outcome structure; one headline figure per card.

## 3. Visual system (derive from the reference)
- Extract palette (hex), type pairing, rules/dividers, imagery treatment, motifs. Write them as design tokens: color, type scale, spacing (8px grid), radius, shadow, motion.
- Use the reference signature elements sparingly: once in the hero, echoes elsewhere (thin rules, small caps labels).
- Alternate dark brand sections with light reading sections for long-form readability.
- Contrast: WCAG AA minimum (4.5:1 body, 3:1 large text). Check gold-on-white and similar accent combos; darken accent for text on light backgrounds.
- Type: body 16 to 18px, line length 60 to 75ch, heading scale ratio about 1.25.

## 4. Page designs
- Design desktop (1440) and mobile (390) for every key template; note tablet behavior.
- Use real copy from the brief, never lorem ipsum. Truncate only where the layout requires it, and say so.
- Specify component states: hover, focus-visible, active, error, success, loading, empty.
- Forms: visible labels, required markers, inline errors, autocomplete attributes, preserved input on failure.
- Images: separate background and portrait assets, alt text, responsive sizes, lazy-load below the fold.
- Deliver as a reviewable preview (design canvas or private HTML artifact) plus a short spec of tokens and components.

## 5. Stack recommendation
- Choose from requirements: static/SSG for portfolios (fast, indexable), content editing needs (Markdown/MDX in git vs. git-based or headless CMS), forms (serverless function or managed service with spam protection and rate limiting), hosting/DNS, analytics (privacy-friendly, GDPR).
- Give one recommendation plus one alternative, with why, rough cost, and what the owner must do to edit content.

## 6. Handoff checklist
- Open questions and [Confirm] items, grouped by owner.
- Asset list (sizes, formats) and who provides each.
- Acceptance checks per breakpoint, keyboard nav, link verification, form paths.
