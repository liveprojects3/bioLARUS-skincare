# Image assets

All images on the site live in this folder (`brand/`, `ingredients/`, `products/`).

## Replace an image

Drop a new `.webp` with the **same file name** into the same folder, or let the helper do the resizing and naming:

```bash
node scripts/prepare-images.mjs <folder-with-your-images>
```

Name each file after the image it replaces (for example `cloudburst-serum-main.png`). `--trim N` first removes N percent from every edge. Components show images with a cover crop, so a different aspect ratio will not break a layout, but important content can be cut off. See [`IMAGE-PROMPTS.md`](../../IMAGE-PROMPTS.md). If `npm run dev` keeps showing the old picture, delete `.next/dev/cache/images` and restart.

## Photographs

| File | Size (px) | Used in |
| --- | --- | --- |
| `brand/home-hero-desktop.webp` | 2400 × 1340 | Home hero (wide screens), Shop grid tile, About page |
| `brand/home-hero-mobile.webp` | 1200 × 1136 | Home hero, phones |
| `brand/daily-ritual.webp` | 2400 × 1400 | Home, Cloudburst spotlight |
| `brand/brand-texture-editorial.webp` | 1600 × 2000 | Home, closing banner |
| `brand/about-editorial.webp` | 1600 × 1600 | About page |
| `brand/newsletter-banner.webp` | 1600 × 1600 | Contact page |
| `ingredients/ingredient-hydration.webp` | 1200 × 1500 | Home and Ingredients page |
| `ingredients/ingredient-barrier.webp` | 1200 × 1500 | Home and Ingredients page |
| `ingredients/ingredient-renewal.webp` | 1200 × 1500 | Home and Ingredients page |
| `products/routine-morning.webp` | 1536 × 1536 | Home routine section |
| `products/routine-evening.webp` | 1536 × 1536 | Home routine section |

Each product also has a `-main` (pack shot) and a `-texture` (swatch) image, both 4:5. The prefixes are `pure-balance-cleanser`, `cloudburst-serum`, `barrier-repair-moisturizer`, `clarity-renewal-serum`, `daily-veil-spf` and `overnight-recovery-mask`. The paths are built in `src/data/products.ts`.

## Logo and sharing

| File | Size (px) | Used in |
| --- | --- | --- |
| `brand/biolarus-health-logo.svg` | 1280 × 123 | Header and home hero |
| `brand/biolarus-health-logo-light.svg` | 1280 × 123 | Dark backgrounds |
| `brand/biolarus-health-logo.webp` | 1280 × 123 | Structured data (search engines) |
| `brand/biolarushealth_logo.webp` | 2122 × 332 | Source artwork, not shown on the site |
| `brand/social-share.jpg` | 1200 × 630 | Link previews (`src/app/layout.tsx`) |

The browser icons are `src/app/icon.png`, `src/app/apple-icon.png` and `src/app/favicon.ico`.

## Before launch

The packaging in these photographs is artwork, not a photograph of manufactured stock. Check every printed name, ingredient line, size and time-of-use against the final packs, and replace the photographs once real packaging exists.
