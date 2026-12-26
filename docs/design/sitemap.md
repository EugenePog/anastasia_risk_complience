# Sitemap and page structure

Source: `../requirements/website-upgrade-developer-requirements.md` (December 2026 upgrade) and `../requirements/leadership-impact-v2-review.md` (Leadership & Impact, V2). It replaces the one-page structure of the first version.

| Menu label | Address | H1 | Contents |
|---|---|---|---|
| Home | `/` | Risk leadership for global businesses navigating complexity. | Hero, employers, 6 linked metrics, 4 flagship cases, short expertise, About teaser, 3 articles, Who I Work With, contact |
| Leadership & Impact | `/leadership` | Leadership & Impact | Current transformation, `#flagship` (4 cases), 3 additional cases, `#initiatives` (8 cards), 3 contact links |
| | `/leadership/{slug}` | Case title | Challenge, mandate, approach, achievements with their own `#address`, impact, status, skills, speaking topics, related cases |
| Expertise | `/expertise` | Expertise | 6 equal cards, 3 x 2 on desktop |
| About | `/about` | About Anastasiia | Photo card with social links, story, philosophy, `#experience` timeline, education, founder card, CV when supplied |
| Speaking | `/speaking` | Speaking | 6 topics with audience and takeaways, biography, speaker kit when supplied |
| Insights | `/insights` | Insights | Articles with topic filter |
| | `/insights/{slug}` | Article title | Byline, text, original link, related case and articles |
| Contact | `/contact` | Contact | Form with three enquiry types |

Naming rule: the H1 of a page starts with its menu label. The current item has `aria-current`.

## Enquiry links
`/contact?type=exec`, `?type=speaking` (also shows the event fields), `?type=collab`. The older `?topic=` works too.

## Old addresses that keep working
- `/blog` and `/blog/{slug}` redirect to `/insights` (`public/_redirects`).
- `/#impact`, `/#expertise`, `/#about`, `/#experience` and `/#speaking` are still on the homepage and lead on to the full pages.

## Per-route SEO
Each route needs a unique `<title>` (60 characters or fewer), a meta description (155 or fewer; the homepage uses the longer text from the upgrade document), an Open Graph image and an entry in the sitemap.
