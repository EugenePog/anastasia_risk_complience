# Open items before launch

Open items in the code carry `TODO(confirm)`. Find them with `grep -rn "TODO(confirm)" src astro.config.mjs`.

## Facts for Anastasiia to confirm
| Item | On the site now | Where to change it |
|---|---|---|
| Years of experience | 18+ everywhere. The timeline starts in 2009, which gives 17 | `experience` in `src/config/site.ts` (one place) |
| CIA status | "Certified Internal Auditor", at Eugene's request. The upgrade document says the examination parts are still to be confirmed | `education` in `src/pages/about.astro` |
| Team size at Mercedes-Benz Bank | 11 | `metrics` in `src/config/site.ts`, and `src/content/cases/integrated-second-line.yaml` |
| SOX and DMA in the B2B integration case | Named, as in the document, which asks to verify that they may be disclosed | `src/content/cases/b2b-integration.yaml` |
| Name of the compliance certification | "Globally certified Compliance Management System", as in the document, which asks for the exact name | `src/content/cases/integrated-second-line.yaml` |
| Board-level reporting | "Executive and board-level risk reporting", as in the document, which asks to verify the scope | `src/content/expertise/enterprise-risk.yaml` |
| Central Bank inspection | Listed under Mercedes-Benz Bank only | `src/content/cases` |
| Employer names, figures and case details | Shown as in the document | `src/content/cases`, `src/content/initiatives` |
| AI case: business context, what was reviewed, stakeholders, effect on launch decisions, number of use cases | Only what the documents say | `src/content/cases/responsible-ai-customer-service.yaml` |
| Fraud case: how the ~€20M was measured, over what period, which controls changed, own part in the team's result | "Projected exposure", "part of a wider team" | `src/content/cases/payment-fraud-prevention.yaml` |
| Enterprise risk assessment, EU regulation and third-party risk: approved details | Complete cards without a link | A section in a case, then `case` and `section` in `src/content/initiatives` |
| "30+ mitigated risks" | Left out until supported | `src/content/initiatives/enterprise-risk-assessment.yaml` |
| Years at DORMA and at Air France–KLM | No dates on these two cards. The timeline shows 2009–2015 for both | `period` in `src/content/cases` |
| SberMarket: when the function was built | Role period 2021 – 2022, context 2022 | `src/content/cases/risk-function-from-scratch.yaml` |
| Where the document has two versions or no wording | See [text-comparison.md](requirements/text-comparison.md) | |
| Takeaways and audiences of the six talks | Drafted for approval | `src/content/talks` |
| Speaking availability and formats | Left out | `src/pages/speaking.astro` |
| Privacy text | States what the site does. Lawful basis and retention are open | `src/pages/contact.astro` |
| LinkedIn address | From the first requirements document | `src/config/site.ts` |

## Files and content to supply
| Item | Until then | What to do |
|---|---|---|
| Larger portrait file | The photo of 26 December, cropped to 612 x 765 px | Replace `src/assets/portrait.jpg` with a 4:5 crop of the original, 1000 x 1250 px or larger |
| Executive CV without private contact details | No download link | Add `src/assets/downloads/executive-cv.pdf` |
| Speaker kit | No download link | Add `src/assets/downloads/speaker-kit.pdf` or `.zip` |
| Articles (6 to 10 planned, fewer is fine) | Insights points to LinkedIn and Instagram | [editing-guide.md](editing-guide.md) |
| 3 to 5 testimonials with consent | No section | Not built yet |
| Playroom Nearby link | Name only | `src/pages/about.astro` |

## Accounts and decisions
- Domain and mailbox: [cloudflare-setup.md](cloudflare-setup.md), parts B and C. Redirect the `workers.dev` address only after DNS and HTTPS work.
- Analytics: off. Cloudflare Web Analytics counts page views without cookies. Counting button clicks or sent forms needs another tool.
- There is no staging site: a merge into `main` goes live. Review locally with `npm run build && npm run preview`. Roll back in Cloudflare under Worker → Deployments.

## On the live site
- Send a message of each type and reply to one. Check that the reply goes to the visitor.
- Open an old `/blog` link and check that it lands on Insights.
- Look at the site on a real iPhone and Android phone, and in Safari and Firefox. The automated tests use Chromium only.
- Measure loading speed with [PageSpeed Insights](https://pagespeed.web.dev/).
