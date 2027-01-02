# FOLIO — frontend

Presentation-first homepage for FOLIO, a fashion magazine / independent multibrand boutique. Frontend only; brand pages show a placeholder product grid; no backend, auth or checkout.

## Architecture
- `src/App.tsx` — Wouter router using `import.meta.env.BASE_URL` as base (prefix-aware). Routes: `/`, `/shop`, `/designers`, `/designers/:id`, `/designers/:id/:productId`, `/bag`, `/account`, 404.
- `src/components/folio/layout.tsx` — skip link, header, `<main>`, footer landmarks.
- `src/components/folio/site-header.tsx` — header (normal on inner pages; on home it is pinned with the hero and the page slides over it): wordmark left, hamburger right, dropdown nav beneath button. Closes on toggle, outside pointer, Escape (returns focus to button), selection and route change. `aria-expanded`/`aria-controls`/`aria-current`, arrow/Home/End keys, 44px targets.
- `src/components/folio/editorial-image.tsx` — `<picture>` with separate mobile/desktop source, aspect ratio and focal point; eager + `fetchpriority=high` for the hero, lazy otherwise; text fallback on load error; whole image is a labelled link.
- `src/components/folio/brand-section.tsx` — renders one brand from config onto a 12-col grid using size/alignment/spacing.
- `src/pages/home.tsx` — full-viewport hero pinned with `position: sticky`, then a `.cover-sheet` with the brand sections (sorted by `sortPosition`) that slides up over it on scroll. `src/hooks/use-cover-snap.ts` completes that slide after a small scroll in either direction.
- `src/pages/coming-soon.tsx` — honest placeholders for future routes.
- `src/pages/designer.tsx` — brand shop page (`/designers/:id`): product grid, 2/3/4 columns. Every homepage photo, the hero included, links to one.
- `src/pages/product.tsx` — product detail (`/designers/:id/:productId`): photo gallery, size choice, info sections. 
- `src/pages/bag.tsx` — the bag as a fitting room (`/bag`; `/styling-room` redirects here). `src/lib/bag.tsx` keeps items, sizes and what is worn in `localStorage`: one outer layer, plus either a dress or a top and a bottom. No checkout.
- `src/components/fitting/` — `product-drag.tsx` (mouse drag, or long press on touch: onto the mannequin adds to the bag, off it removes), `mannequin.tsx` (drawn women's S), `garment.tsx` (a placeholder drawing per garment type). Garment sizes M and L only widen the drawing; this is not a measured fit.

- `src/lib/i18n.tsx` — Korean and English. Interface text is in its two dictionaries; text that belongs to data (product names, image descriptions) is `{ en, ko }` in the data files. Starts in the browser's language, and the KR/EN switch in the header is remembered.

## Editing data
- Brands: `src/data/brands.ts` (typed `Brand`: id, name, origin, desktopImage/mobileImage {src, aspect, focus}, alt, destination, size `small|medium|large|full`, alignment `left|center|right`, spacing `tight|normal|generous|vast`, sortPosition, optional copy and collection — kept as data, not shown on the homepage). Add an object; no UI changes needed.
- Hero: `src/data/hero.ts` (`destination` is the brand page it opens).
- Mannequin sizes: `src/data/mannequins.ts`. M and L are listed but not drawn yet.
- Products: `src/data/products.ts`, per brand id. Set `fittingImage` (transparent, 400 x 1000 canvas) to dress the mannequin in real product art. Currently all placeholders with empty image frames.

## Tokens
All `--folio-*` variables at the bottom of `src/index.css`: type (fonts, sizes, tracking), spacing scale, max width, gutter, grid columns/gap, border, timing, touch target. Palette is the neutral HSL block in `:root`. Reduced motion disables transitions.

## Assets and provenance
All imagery is original AI-generated art (Replit image generation) created for this project; brands are fictional. Source PNGs are in `attached_assets/generated_images/` (git-ignored). Optimized WebP copies (~80 KB each, 1024px, quality 78) are in `public/images/`.

To replace: drop new art in, then
`magick in.png -resize '1800x1800>' -strip -quality 78 public/images/name.webp`
and update the `src` in the data file.

## Verification and current limitations
- TypeScript check passed. The development server starts successfully.
- Desktop (1440px) and mobile (390px) opening layouts were visually inspected. The mobile hero uses its own composition. Responsive grid spans stay within twelve columns.
- Source-level accessibility checks cover semantic landmarks, skip link, image-link names, visible focus, 44px navigation targets, Escape/outside-click/selection dismissal, and reduced-motion styles. Browser zoom is allowed.
- Keyboard interaction and screen-reader behavior have not had an automated end-to-end or assistive-technology audit.
- Below-the-fold images are intentionally lazy-loaded; a full-page screenshot may capture their reserved space before loading.
- Original artwork is 1024px and can soften on large high-density displays. Brand images currently share source files across breakpoints with configurable crops; replace mobile sources independently when desired.
- Fonts currently use Google Fonts with local system fallbacks. No accounts or payments are implemented; the fitting room is 2D.
