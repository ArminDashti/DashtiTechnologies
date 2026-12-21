# AGENTS.md

- Work on `main`; run `npm run build` before committing.
- Keep product copy and metadata in `src/data/products.ts`; do not duplicate it in components.
- Use `asset()` from `src/lib/asset.ts` for files under `public/`; keep `base: './'` so the site works on subpaths.
- Use only design tokens and existing classes in `src/styles.css`; no inline comments in source.
- After UI changes, verify desktop (1440), tablet (834), and mobile (390) renders and check for horizontal overflow.
- Keep `dist/` untracked; deploy it as static output only.
