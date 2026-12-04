# Image prompts for Biolarus Health

Use this when you want to regenerate a photograph. File sizes and where each image appears are listed in [`public/images/README.md`](public/images/README.md).

## How to use

1. Generate the six `-main` pack shots first, then reuse them as references for every other image of the same product and for the group shots.
2. Build each prompt as: **style block** + **the image's own line** + the aspect ratio.
3. For anything with packaging, generate it with a **blank front** and add the logo and type afterwards in Photoshop, Figma or Canva. Image models tend to redraw logos and garble small print.
4. Save the results in one folder, named after the file they replace, and run `node scripts/prepare-images.mjs <folder>`. Add `--trim 7` if your tool puts a mark in a corner.

## Style block

> A real studio photograph, not a render. Medium-format camera, one large soft window light from the upper left, soft shadows falling to the lower right. Pale aqua, mint, teal and near-white, with deep slate for caps and printed text. No warm, beige, pink or gold tones. Honed stone, lime-washed plaster, fluted glass, real water droplets. Frosted glass, soft-touch matte plastic, finely ribbed caps. Calm, restrained, premium.

**Avoid:** CGI or illustration look, sticker labels, text errors, invented or extra logos, other brand names, lens flare, glow, HDR, heavy grain, people or hands, watermarks.

## Logo and printed type

- Logo file: `public/images/brand/biolarus-health-logo.svg`, the dark **bioLARUSHealth** wordmark. Do not redraw, recolour or stretch it.
- Print it only on light surfaces, centred, about 55 to 75 percent of the pack width, following the curve of the pack.
- Everything else is upright sans-serif in deep slate: product name, type line, hairline rule, key ingredients, time of use and size.

| Product | Pack | Printed text |
| --- | --- | --- |
| Pure Balance Gel Cleanser | Near-white pump bottle, slate pump | Pure Balance · GEL CLEANSER · GLYCERIN · PANTHENOL · ALOE VERA · AM + PM · 150 ML / 5.07 FL OZ |
| Cloudburst Hydrating Serum | Frosted dropper bottle, teal bulb | Cloudburst · HYDRATING SERUM · HYALURONIC ACID · GLYCERIN · PANTHENOL · AM + PM · 30 ML / 1.01 FL OZ |
| Barrier Repair Moisturizer | Frosted jar, slate ribbed lid | BARRIER REPAIR · MOISTURIZER · CERAMIDES · SQUALANE · NIACINAMIDE · AM + PM · 50 ML / 1.69 FL OZ |
| Clarity Renewal Serum | Pale aqua dropper bottle, slate bulb | Clarity · RENEWAL SERUM · NIACINAMIDE · ZINC PCA · PANTHENOL · PM · 30 ML / 1.01 FL OZ |
| Daily Veil SPF 50 | Near-white squeeze tube, slate flip cap | Daily Veil SPF 50 · DAILY SUNSCREEN · AM · 50 ML / 1.69 FL OZ |
| Overnight Recovery Mask | Pale mint jar, slate ribbed lid | OVERNIGHT RECOVERY MASK · NIGHT TREATMENT · SQUALANE · GLYCERIN · CERAMIDES · PM · 60 ML / 2.03 FL OZ |

Check this table against the final packs before printing it onto new images. The SPF rating must match real test results.

## Pack shots (4:5, 1600 × 2000)

For each product: *"[Pack description] standing alone, centred, on a glossy pale mint surface against a seamless pale aqua backdrop, with a faint reflection. Front view, blank front."*

Files: `products/<prefix>-main.webp`.

## Texture swatches (4:5, 1600 × 2000, no logo or text)

| File | Prompt line |
| --- | --- |
| `products/pure-balance-cleanser-texture.webp` | Macro of a clear teal gel bead and a lightly foaming smear on a near-white surface. |
| `products/cloudburst-serum-texture.webp` | Macro of a glass dropper releasing a clear drop beside a round bead of water-light serum on pale mint stone. |
| `products/barrier-repair-moisturizer-texture.webp` | Macro of a rich off-white cream swirl with soft peaks on teal stone. |
| `products/clarity-renewal-serum-texture.webp` | Macro of a pale aqua serum smear with a dropper releasing a drop above it. |
| `products/daily-veil-spf-texture.webp` | Macro of a smooth white ribbon of lotion in an S curve on pale aqua. |
| `products/overnight-recovery-mask-texture.webp` | Macro of a glossy pale mint gel-cream swirl on deep teal. |

## Scenes with packaging

| File | Ratio | Prompt line |
| --- | --- | --- |
| `brand/home-hero-desktop.webp` | 2400 × 1340 | Cleanser, Cloudburst, Clarity, Barrier Repair and Daily Veil grouped at staggered heights on a pale stone ledge in the right half, fluted glass behind. Left side bare and calm. |
| `brand/home-hero-mobile.webp` | 1200 × 1136 | The same five products, filling the frame. |
| `brand/daily-ritual.webp` | 12:7 | The Cloudburst bottle alone, right of centre, on wet stone. Left half calm for a headline. |
| `brand/about-editorial.webp` | 1:1 | The Cloudburst bottle alone on wet stone with a smooth pebble, soft teal wall. |
| `products/routine-morning.webp` | 1:1 | Cleanser, Cloudburst, Barrier Repair and Daily Veil in a row on stone, morning light, all fully in frame. |
| `products/routine-evening.webp` | 1:1 | Cleanser, Clarity, Barrier Repair and Overnight Recovery Mask in a row, calm evening light, all fully in frame. |

## Scenes without packaging (no logo or text)

| File | Ratio | Prompt line |
| --- | --- | --- |
| `brand/brand-texture-editorial.webp` | 4:5 | Thick white-mint cream swipe across a glossy slate-teal tile. |
| `brand/newsletter-banner.webp` | 1:1 | Slate-teal plaster wall with the soft shadow of a eucalyptus branch, weighted to the right. |
| `ingredients/ingredient-hydration.webp` | 4:5 | Clear gel droplets on wet pale mint stone, one large drop near the centre. |
| `ingredients/ingredient-barrier.webp` | 4:5 | Rich white cream swirl in a shallow ceramic dish, seen from above. |
| `ingredients/ingredient-renewal.webp` | 4:5 | A serum drop falling into still liquid with fine ripples, deep teal background. |

## Social share image

`brand/social-share.jpg` (1200 × 630) is a composed graphic with the logo and a product photograph, not a generated picture. Replace it by exporting a new JPG at the same size and name.
