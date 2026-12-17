# Open items before launch

Every open item in the code carries `TODO(confirm)`. Find them with `grep -rn "TODO(confirm)" src astro.config.mjs`.

| Item | Now | Where to change it |
|---|---|---|
| Portrait | Circle that says "Portrait placeholder" | Add a square photo, 900 px or larger, as `src/assets/portrait.jpg` |
| Background photo | Generated skyline | Replace `src/assets/skyline-placeholder.jpg` (2400 px wide, licensed); keep the name or update `src/components/Skyline.astro` |
| Social preview image | Uses the generated skyline | `public/og-default.png`, 1200 x 630 |
| First 2 or 3 blog articles | Three `[Placeholder]` drafts, hidden on the live site | `npm run cms`, or files in `src/content/articles` |
| LinkedIn address | Taken from the requirements document | `src/config/site.ts` |
| CIA credential wording | "Certified Internal Auditor", as in the requirements | `src/pages/index.astro`, `credentials` |
| Employer names, figures (30%, 46%, multimillion-euro projected) and inspection findings | Shown as in the design | `src/content/cases` |
| Event photo, recording or organiser quote | Left out until there is a verified one | `src/pages/index.astro`, speaking block |
| Inbox, domain | Not set | [cloudflare-setup.md](cloudflare-setup.md), parts B and C |

## On the live site
- Send a real message and reply to it. Check that the reply goes to the visitor.
- Open `/contact?topic=speaking` from the Speaking enquiry button.
- Follow the LinkedIn and Instagram links and every article link.
- Look at the site on a real phone.
