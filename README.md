# Over2You

Premium streetwear storefront — [over2you.shop](https://over2you.shop)

Astro 5 + vanilla TS/JS over a CMS-managed JSON catalog. TR-first UI with EN
toggle. KVKK and mesafeli satış pages baked in.

## Stack

- **Astro 5** — static output, zero JS by default
- **Vanilla TS/JS** — `app.js`, `i18n.js`, `carousel-3d.js`
- **Söhne** — full weight family self-hosted in `public/fonts/`
- **Playwright** — visual-regression scripts in `scripts/`
- **JSON catalog** — `public/data/{products,settings}.json`, edited via the
  separate [over2you-cms](https://github.com/Sylvan-Ai/over2you-cms)

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # → dist/
npm run preview    # serve the build locally
```

Requires Node `18.20+`, `20.3+`, or `22+`.

## Project layout

```
src/
├── layouts/Layout.astro          # header + cart drawer + lang switch
├── components/
│   ├── Footer.astro
│   ├── LegalVar.astro            # injects company info into legal pages
│   └── LegalWarning.astro
├── assets/                       # the logo: over2you.svg (wordmark), r2y.svg (monogram)
├── data/legal-vars.json          # company info source
├── data/sections.json            # erkek, 1*, kadın: menu, home banners and pages
├── data/store.json               # map pin and opening hours of the store page
└── pages/
    ├── index.astro               # home (opening slide, then a slide + tile per section)
    ├── shop.astro                # catalog + filters
    ├── [section].astro           # /erkek, /1yildiz, /kadin
    ├── magazamiz.astro           # store address, map, directions
    ├── product.astro             # PDP — gallery, 360, magnify, size picker
    ├── checkout.astro            # 3 payment paths
    ├── confirmation.astro
    ├── about.astro
    ├── iletisim.astro            # contact
    ├── kunye.astro               # imprint
    ├── kargo.astro               # shipping policy
    ├── iade-politikasi.astro     # returns
    ├── mesafeli-satis.astro      # distance-selling agreement
    ├── kullanim-kosullari.astro  # terms
    ├── gizlilik-politikasi.astro # privacy
    └── 404.astro

public/
├── admin/    # entry into the CMS
├── css/      # design system
├── js/       # app, i18n, carousel-3d
├── data/     # products.json + settings.json (CMS-owned)
├── fonts/    # Söhne weights
└── img/      # hero + product imagery
```

## i18n

TR is the default (`<html lang="tr">`). `public/js/i18n.js` swaps copy when
the language pill in the header is clicked. All strings live in a single
`O2Y_TRANSLATIONS` object keyed `tr` / `en`.

## Catalog & settings

Both data files in `public/data/` are owned by the
[over2you-cms](https://github.com/Sylvan-Ai/over2you-cms) — a separate Node
service that authenticates against bcrypt-hashed users and writes back to the
storefront's JSON. Settings cover branding, IBAN, hero slides, shipping
thresholds, WhatsApp number, and the announcement bar. `public/admin/` ships
a static admin UI bundled with the build for in-storefront edits.

## Sections

`src/data/sections.json` drives the menu, the home slideshow, the home tiles and
the section pages, all in the order of the file. A product belongs to a section
when the panel ticked it (`product.sections`, e.g. `["erkek", "1yildiz"]`); one
product can be in several. The panel keeps the same ids in its `SECTIONS` list.

`banner` is `null` until the photo exists: the home page then shows the section
name on a plain panel. The photos are portrait and carry no logo or text, the page
draws both. To add one, put it under `public/img/banner/` with a new name (images
are cached for an hour) and set

- `img`: the file
- `side`: where the photo stands on a landscape screen; logo, button and tile title
  take the other side, so it should be the empty one
- `focus`, `tileFocus`: `object-position` in the slide and in the tile
- `tone` (next to `banner`): the wall's colour, which the photo fades into

The opening slide is in `src/pages/index.astro`. `public/img/og/over2you.jpg`, the
picture that link previews show, is that slide at 1200x630.

`src/data/store.json`: `mapQuery` is what Google Maps is asked for (`"lat,lng"`
puts the pin exactly; empty = the imprint address), `hours` stays off the page
while it is empty. Instagram and TikTok addresses come from the panel (Settings,
Contact & Social); an empty one hides its icon.

## Payments

| method        | status        | notes                                           |
| ------------- | ------------- | ----------------------------------------------- |
| iyzico (card) | frontend only | settings slot for keys; payment backend pending |
| bank transfer | wired         | IBAN block shown at checkout                    |
| WhatsApp      | wired         | builds a pre-filled cart message to your number |

## Visual regression

`scripts/eyeball-*.cjs` — Playwright snapshots used to verify product-page
states (cart drawer, 360 mode, gallery, magnify lens) after layout changes.

```bash
node scripts/eyeball-360.cjs
```

## Deploy

Static output. Run `npm run build` and serve `dist/` from any static host;
production is currently behind nginx at over2you.shop.

No GitHub Actions, no Pages workflow — that path was retired.

## License

All rights reserved © 2026 Over2You.
