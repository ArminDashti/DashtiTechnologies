# Dashti Technologies

Landing page for the Dashti Technologies product portfolio: Helix, Verso, Lexmora, WeGent, Alamut, AIPedia, and Huginn.

Dark editorial design built with React, TypeScript, and Vite. No backend, no tracking, self-hosted fonts, and relative asset paths so the built site works at any URL path.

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

Upload the contents of `dist/` to any static host (GitHub Pages, Cloudflare Pages, Netlify, or a subfolder on an existing server). `base: './'` in `vite.config.ts` keeps assets portable across root domains and subpaths. No SPA rewrite rules are needed.

## Editing content

- Product copy, links, categories, accents, highlights, and stacks live in `src/data/products.ts`.
- Product visuals live in `src/components/ProductVisual.tsx`.
- Hero copy, principles, studio section, and footer live in `src/App.tsx`.
- Colors, layout, and breakpoints live in `src/styles.css`.

## Project layout

```text
index.html                  SEO and document shell
src/App.tsx                 Page sections, filters, reveal and scroll behaviour
src/components/             Hero orbit, product card, product dialog, visuals
src/data/products.ts        Single source of truth for the seven products
src/assets/fonts/           Inter, Instrument Serif, Vazirmatn + OFL licences
public/brands/              Product logos and generated marks
public/armin.jpg            Studio portrait
```

## Credits

- Product names, logos, and descriptions belong to their respective Dashti Technologies projects.
- Inter, Instrument Serif, and Vazirmatn are bundled under the SIL Open Font License (see `src/assets/fonts/OFL-*.txt`).
