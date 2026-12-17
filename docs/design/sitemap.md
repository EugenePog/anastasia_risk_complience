# Sitemap and page structure

Full detail and rationale: `design-brief.md` §2. Copy: `../requirements/personal-website-structure.md`.

```
/                       Homepage (one long page with anchors)
├─ #top                 Home (hero)
├─ #impact              Leadership & Impact
├─ #expertise           How I help + Core expertise
├─ #about               Bio, #experience timeline, education & credentials, founder note, speaking
│  ├─ #experience
│  └─ #speaking         3 talks, speaker bio (3rd person), enquiry button
/blog                   Blog index (AI Risk Series first, topic filters)
/blog/{slug}            Article template (own articles only; LinkedIn items link out)
/contact                Contact form
/contact?topic=speaking Preselects "Speaking invitation" + event hint
```

## Header
Wordmark → `/`. Menu: Home (`/`), Leadership & Impact (`/#impact`), Expertise (`/#expertise`), About (`/#about`), Blog (`/blog`), Contact (button, `/contact`). On subpages, section links resolve to homepage anchors. Speaking is merged into About (decision 16 Dec 2026): no menu item, but `/#speaking` stays a working deep link.

## Naming rule
(Decision 16 Dec 2026.) Navigation naming is 1:1: every menu label is exactly the H1 (page) or H2 (homepage section) it points to, with a descriptive line under it: Home, Leadership & Impact, Expertise, About, Blog, Contact. The current item is gold with an underline (`aria-current`).

| Menu label | Target | Heading on target |
|---|---|---|
| Home | `/` | hero H1 (Home is the page itself) |
| Leadership & Impact | `/#impact` | H2 "Leadership & Impact" |
| Expertise | `/#expertise` | H2 "Expertise" |
| About | `/#about` | H2 "About" (contains #experience and #speaking) |
| Blog | `/blog` | H1 "Blog"; homepage preview H2 "Blog" |
| Contact | `/contact` | H1 "Contact"; homepage band H2 "Contact" |

## Homepage section order
1. Header
2. Hero: eyebrow, H1 "Risk leadership for global businesses in transition", intro, buttons (View leadership & impact → `#impact`, Get in touch → `/contact`), circular portrait, script name
3. Career highlights bar: Booking.com, J.P. Morgan, Mercedes-Benz Bank, Air France–KLM (as text) + 3 metrics
4. `#impact`: lead cases 01 Booking.com B2B, 03 SberMarket, 07 Mercedes-Benz Bank; Dorma supporting strip (46%); "More selected work" list (02, 04, 05, 06, 08, 09, KLM.ru)
5. `#expertise`: 4 situations beside 5 expertise areas
6. `#about`: bio → `#experience` → credentials & founder → `#speaking` sub-block (skyline background)
7. Blog preview (H2 "Blog"): 3 latest + "View all articles on the Blog"
8. Contact CTA band, footer (nav repeat, LinkedIn, Instagram @pro_compliance)

## Per-route SEO
Each route needs a unique `<title>` (<60 chars), meta description (<155 chars), Open Graph image, and an entry in `sitemap.xml`.
