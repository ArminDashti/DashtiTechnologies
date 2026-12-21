# DOCUMENTS.md

## What this is

Single-page marketing site for Dashti Technologies (`#top`, `#products`, `#approach`, `#studio`). Static Vite + React 19 + TypeScript app, no router, no API.

## Sections

| Section | Contents |
|---|---|
| Hero | Headline, dual CTAs, studio stats, interactive orbit of all seven products, scrolling name ticker |
| Products (`#products`) | Category filters (All, AI & agents, Language & knowledge, Systems & web), seven bento cards with custom CSS/SVG visuals, per-product detail dialog with highlights, stack, GitHub link |
| Approach (`#approach`) | Four studio principles |
| Studio (`#studio`) | Portrait, studio story, GitHub and product CTAs |
| Footer | Navigation, GitHub profile, copyright and credit |

## Products

| Product | Category | Filters | Source |
|---|---|---|---|
| Helix | AI Research | ai | https://github.com/ArminDashti/Helix |
| Verso | AI Chat | ai | https://github.com/ArminDashti/Verso |
| Lexmora | Language | knowledge | https://github.com/ArminDashti/Lexmora |
| WeGent | Weather | systems | https://github.com/ArminDashti/WeGent |
| Alamut | Systems | systems | https://github.com/ArminDashti/Alamut |
| AIPedia | Knowledge | knowledge | https://github.com/ArminDashti/AIPedia |
| Huginn | Browser Agent | ai | https://github.com/ArminDashti/HuginnExtension |

## Behaviour

- Filters re-render the bento grid with `card-in` animation; counts come from `src/data/products.ts`.
- Product detail opens in a native `<dialog>` (ESC, backdrop click, close button, and "Back to products" all close it with fade animation; body scroll is locked while open).
- `[data-reveal]` elements fade in through `IntersectionObserver`; `.reveal-ready` is added on mount so content stays visible without JavaScript.
- `prefers-reduced-motion` disables marquee, orbit float/rings, reveal, and dialog transitions.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server at http://127.0.0.1:5179/ |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve `dist/` at http://127.0.0.1:4179/ |
| `npm run typecheck` | `tsc --noEmit` |
