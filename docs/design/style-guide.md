# Style guide (design tokens)

Derived from the LinkedIn banner reference (`../assets/linkedin-banner-reference.png`) and the requirements doc. Visual board: `canvas/style-guide.dc.html`. Implement these as CSS custom properties.

## Colour
| Token | Hex | Use |
|---|---|---|
| `--navy-deep` | #071022 | Header, footer |
| `--navy` | #0B1730 | Hero, dark sections, text on gold buttons |
| `--card-navy` | #171C2F | Dark cards on light sections (initiatives, expertise, audiences) |
| `--champagne` | #DBC6A1 | Highlights on dark cards, never text on light |
| `--gold` | #D5AE67 | Fine rules, primary buttons, accents **on navy only** |
| `--gold-hover` | #E4C489 | Gold button hover |
| `--gold-text` | #8A6A2E | Labels/eyebrows on light backgrounds (4.6:1) |
| `--off-white` | #F7F6F2 | Reading sections, page background |
| `--ink` | #17243A | Body text on light |
| `--light` | #F5F7FA | Text on dark |
| `--muted` | #4A566B | Secondary text on light |
| `--error` | #B42318 | Form errors |

Gold #D5AE67 on off-white is 1.9:1: never use it for text on light backgrounds.

## Typography
- Headings H1–H3: Playfair Display 500.
- Body, nav, labels, forms: Inter 400 / 500 / 600.
- Name in the hero: Playfair Display, white. No script font.
- Sizes: hero H1 56 px desktop / 36 px mobile; H2 42 / 30; body 17–18 px; eyebrow 12 px uppercase, letter-spacing .22em.
- Article reading measure: 680 px.
- Self-host fonts (Fontsource), no Google Fonts CDN in production.

## Layout
- Content width 1,200 px; 8 px spacing grid.
- Section padding 104 px desktop / 48 px mobile.
- Radius 2 px. Shadow on hover only (`0 18px 40px rgba(11,23,48,.12)`).
- Case cards: white, 3 px gold top rule; order = org label → headline figure → title → summary → link.
- Grids: flagship cases and initiatives 2 columns, expertise 3; one column on mobile.
- Focus: `outline: 2px solid var(--gold); outline-offset: 3px` on links and buttons.
- Mobile breakpoint: 720 px. The menu collapses below 1,180 px.

## Section rhythm (homepage)
navy hero and metrics → off-white impact → white expertise → navy about → off-white insights → white audiences → navy contact and footer.

## Imagery
- Plain navy backdrop. No skyline, globe or dots.
- Portrait: upright 4:5 crop, square corners, no frame. On About it sits in a card with a thin gold border, social links and a quote. Name and title are always HTML text.
- No decorative numbering or icons.
