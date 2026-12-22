# DOCUMENTS.md

## What this is

Single-page marketing site for Dashti Technologies with hash-based pages: home (`#/`), products (`#/products`), product detail (`#/products/<id>`), contact (`#/contact`), and about (`#/about`). Static Vite + React 19 + TypeScript app, no API.

## Pages

| Page | Route | Contents |
|---|---|---|
| Home | `#/` | Viewport-locked hero with headline, two CTAs, interactive orbit of all seven products, scrolling name ticker. No scroll, no footer |
| Products | `#/products` | Category filters (All, AI & agents, Language & knowledge, Systems & web), seven bento cards with custom CSS/SVG visuals |
| Product detail | `#/products/<id>` | Full product page: visual, category, tagline, description, highlights, stack, live subdomain CTA, GitHub link, previous/next product pager |
| Contact us | `#/contact` | Contact page with "coming soon" card (no real contact details yet) |
| About us | `#/about` | Studio story (no portrait) plus the four studio principles |
| Not found | any other hash | 404 page with links to home and products |

Shared header and footer show only **Products**, **Contact us**, and **About us**. Footer reads `© 2026 Dashti Technologies LLC`. Header and footer are hidden on home except the header.

## Products

| Product | Category | Filters | Live | Source |
|---|---|---|---|---|
| Helix | AI Research | ai | https://helix.dashtitech.ir | https://github.com/ArminDashti/Helix |
| Verso | AI Chat | ai | https://verso.dashtitech.ir | https://github.com/ArminDashti/Verso |
| Lexmora | Language | knowledge | https://lexmora.dashtitech.ir | https://github.com/ArminDashti/Lexmora |
| WeGent | Weather | systems | https://wegent.dashtitech.ir | https://github.com/ArminDashti/WeGent |
| Alamut | Systems | systems | https://alamut.dashtitech.ir | https://github.com/ArminDashti/Alamut |
| AIPedia | Knowledge | knowledge | https://aipedia.dashtitech.ir | https://github.com/ArminDashti/AIPedia |
| Huginn | Browser Agent | ai | https://huginn.dashtitech.ir | https://github.com/ArminDashti/HuginnExtension |

## Behaviour

- Hash routing (`src/lib/router.ts`) keeps direct links and refreshes working on static hosts without rewrite rules; each product has its own URL.
- Hovering or focusing **Products** in the header opens a dropdown listing all seven products sorted alphabetically by name, with their icons and categories.
- Filters re-render the bento grid with `card-in` animation; counts come from `src/data/products.ts`.
- Product cards, orbit icons, and pager links navigate to product pages; card "Visit" links open the live product subdomains.
- `[data-reveal]` elements fade in through `IntersectionObserver`; `.reveal-ready` is added on mount so content stays visible without JavaScript.
- `prefers-reduced-motion` disables marquee, orbit float/rings, reveal, and transitions.
- Home locks document scroll (`html.is-home`) and sizes the orbit to the viewport height.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server at http://127.0.0.1:5179/ |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve `dist/` at http://127.0.0.1:4179/ |
| `npm run typecheck` | `tsc --noEmit` |
