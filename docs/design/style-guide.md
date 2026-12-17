# Style guide (design tokens)

Derived from the LinkedIn banner reference (`../assets/linkedin-banner-reference.png`) and the requirements doc. Visual board: `canvas/style-guide.dc.html`. Implement these as CSS custom properties.

## Colour
| Token | Hex | Use |
|---|---|---|
| `--navy-deep` | #071022 | Header, footer |
| `--navy` | #0B1730 | Hero, dark sections, text on gold buttons |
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
- Signature name: Pinyon Script, **hero only, once**.
- Sizes: hero H1 60 px desktop / 38 px mobile; H2 42 / 30; body 17–18 px; eyebrow 12 px uppercase, letter-spacing .22em.
- Article reading measure: 680 px.
- Self-host fonts (Fontsource), no Google Fonts CDN in production.

## Layout
- Content width 1,200 px; 8 px spacing grid.
- Section padding 104 px desktop / 48 px mobile.
- Radius 2 px. Shadow on hover only (`0 18px 40px rgba(11,23,48,.12)`).
- Case cards: white, 3 px gold top rule; order = org label → headline figure → title → Remit / Action / Outcome.
- Focus: `outline: 2px solid var(--gold); outline-offset: 3px` on links and buttons.
- Mobile breakpoint in the design: 720 px.

## Section rhythm (homepage)
navy hero → navy metrics → off-white impact → navy expertise → off-white about → skyline speaking (part of About) → off-white blog preview → navy CTA / footer.

## Imagery
- Hero background: skyline + subtle dotted globe, dark gradient overlay in CSS (`linear-gradient(90deg, rgba(7,16,34,.94) 0%, rgba(7,16,34,.78) 48%, rgba(7,16,34,.35) 100%)`). The canvas uses a generated placeholder; final photo is **[Confirm]**. Export AVIF/WebP at 1600 and 2400 px.
- Portrait: separate asset, circular, light rim. Name, title and headline are always HTML text, never baked into images.
