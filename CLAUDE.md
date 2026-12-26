# Project notes for Claude

- Executive portfolio site for Anastasiia Kurdiukova. Start with `README.md`, then `docs/`.
- Source of truth for copy: `docs/requirements/leadership-impact-v2-review.md` (26 December 2026) for Leadership & Impact, the cases and Instagram; for the rest `docs/requirements/website-upgrade-developer-requirements.md` (December 2026, from the `.docx` beside it; its later review comments win), then `personal-website-structure.md` for anything it does not cover. Don't invent figures; items marked **[Confirm]** or **[Assumption]** in `docs/design/design-brief.md` need owner sign-off.
- Visual tokens: `docs/design/style-guide.md`. Gold #D5AE67 is never text on light backgrounds; use #8A6A2E there.
- Built stack: `docs/tech-stack.md` (Astro + Keystatic + Cloudflare Workers + Turnstile + Resend). Secrets go in environment variables, never in git.
- Accessibility is a requirement: semantic headings, keyboard nav, visible focus, AA contrast, accessible form errors.
- Before calling a change done: `npm run check`, `npm test`, `npm run build`. Open content items are marked `TODO(confirm)` and listed in `docs/launch-checklist.md`.
