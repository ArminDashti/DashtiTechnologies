# Dashti Technologies

Landing site for the Dashti Technologies software portfolio: Helix, Verso, Lexmora, WeGent, Alamut, AIPedia, and Huginn.

Dark editorial design built with React, TypeScript, and Vite. No backend, no tracking, self-hosted fonts, and relative asset paths so the built site works at any URL path.

## Pages

- `#/` — Home (viewport-locked hero with product orbit and ticker, no scroll)
- `#/products` — Products grid with category filters
- `#/products/<id>` — Dedicated page for each product (e.g. `#/products/helix`)
- `#/contact` — Contact us (contact details coming soon)
- `#/about` — About us (studio story and principles)

Navigation contains only **Products**, **Contact us**, and **About us**. Hovering or focusing **Products** opens a dropdown with all seven product links, sorted by name.

## Run locally

```powershell
npm install
npm run dev
```

Open http://127.0.0.1:5179/.

## Build and preview

```powershell
npm run build
npm run preview
```

`npm run build` type-checks with `tsc` and writes the static site to `dist/`. Preview it at http://127.0.0.1:4179/.

## Deploy

Upload the contents of `dist/` to any static host (GitHub Pages, Cloudflare Pages, Netlify, or a subfolder on an existing server). `base: './'` in `vite.config.ts` keeps assets portable across root domains and subpaths. Hash routes need no SPA rewrite rules.

## Editing content

- Product copy, links, categories, accents, highlights, and stacks live in `src/data/products.ts`.
- Each product also has a live subdomain URL (`https://<product>.dashtitech.ir`) used by the card "Visit" link and the product page's primary button.
- Product visuals live in `src/components/ProductVisual.tsx`.
- Hero copy lives in `src/components/HomePage.tsx`; other pages live in `src/components/`.
- Routes are parsed in `src/lib/router.ts`.
- Colors, layout, and breakpoints live in `src/styles.css`.

## Project layout

```text
index.html                  SEO and document shell
src/App.tsx                 Route switching, reveal animation, document title
src/data/products.ts        Single source of truth for the seven products
src/lib/router.ts           Hash route parsing and links
src/components/             Home, products, product detail, about, contact, header, footer
src/assets/fonts/           Inter, Instrument Serif, Vazirmatn + OFL licences
public/brands/              Product logos and generated marks
public/favicon.svg          Dashti Technologies mark
```

## Credits

- Product names, logos, and descriptions belong to their respective Dashti Technologies projects.
- Inter, Instrument Serif, and Vazirmatn are bundled under the SIL Open Font License (see `src/assets/fonts/OFL-*.txt`).
