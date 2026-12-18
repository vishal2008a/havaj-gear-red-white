# HAVAJ GEARS — Built for the Fight

Official single-page launch website for **Havaj Gears**, featuring **DROP 001 — Havaj Backpack** (Available Now) and concealed previews of Drops **002–007**.

## Project Structure

- `index.html` — Semantic HTML5 storefront, SEO metadata, OpenGraph tags, and structured sections.
- `assets/css/style.css` — Core design tokens (`#C51F32`, `#F2F0EB`, `#242424`, `#141414`, `#090909`), Inter typography, and component styles.
- `assets/css/responsive.css` — Mobile-first progressive enhancement (`480px`, `640px`, `768px`, `1024px`, `1440px`).
- `assets/css/animations.css` — Compositor-only intro and scroll-reveal animations with `prefers-reduced-motion` support.
- `assets/js/main.js` — Entry point bootstrapping intro/navigation and dynamically importing non-critical modules.
- `assets/js/intro.js` — 3-second brand launch intro with `sessionStorage` and `?autostart=1` support.
- `assets/js/navigation.js` — Scroll-responsive navbar and fixed mobile overlay menu.
- `assets/js/animations.js` — `IntersectionObserver` section reveals and lightweight desktop parallax.
- `assets/js/product.js` — Backpack angle gallery, local cart bag drawer, order request modal, and policy dialogs.
- `assets/js/lazy-load.js` — Progressive image loader for deferred elements.
- `assets/images/` — Organized WebP, SVG, and PNG media assets (`logo/`, `hero/`, `backpack/`, `upcoming/`, `general/`).
- `robots.txt` & `sitemap.xml` — Search engine crawling and indexing directives.

## Local Development

```bash
npm install
npm run dev
```

## Launching Future Drops (Drops 002–007)

Each upcoming product card in `index.html` uses `data-product-status="coming-soon"`:

1. Update `data-product-status="coming-soon"` to `data-product-status="available"`.
2. CSS automatically removes the `14px` blur and hides `.product-overlay`.
3. Update `.product-card-status` text from `LOCKED` to `AVAILABLE NOW` and link the card to its product details.
