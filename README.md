# Biolarus Health

Skincare storefront for **biolarusskincare.com** (United States, USD). Built with Next.js 16 (App Router, Cache
Components), React 19, TypeScript and Tailwind CSS 4. The catalogue lives in local data files and the bag is saved
in the browser, with no database or accounts. **Online checkout for this catalogue is not connected yet**, and the
site says so. The one server-side feature is the **payment page for a WooCommerce shop's orders** (`/pay`,
`/return`, `/api/payments/*`, `/api/webhooks/stripe`), described below. The site is set to `noindex, nofollow` for now.

## Run it

```bash
npm install
npm run dev        # http://localhost:3001
npm run build && npm start
npm run lint
```

## Payment page for the WooCommerce shop

A WooCommerce (WordPress) shop takes its card payments here, on this site's Stripe account. This site needs its own
Stripe keys, webhook endpoint, `GATEWAY_API_SECRET` and `STORE_*` settings; `STORE_NAME` must be the real seller.
The shop
runs the **Hosted Card Payments** plugin (`wordpress-plugin/hosted-card-payments`, built with `npm run plugin:zip`
into `dist/hosted-card-payments-1.0.0.zip`; install it under Plugins > Add New > Upload Plugin).

```
WooCommerce checkout ──(1) create ──▶ this site  /api/payments/create   (Bearer shared secret)
        │                                   │ opens ONE PaymentIntent on the Stripe account
        └──(2) redirect customer ───────────▶ /pay?pi=pi_...            (names the shop as the seller, Stripe fields)
                                            │
Stripe ─(3) webhook ─▶ /api/webhooks/stripe ┴─(4) ping ─▶ shop /wp-json/hosted-card/v1/webhook
                                                             │ names only an order, never the verdict
WooCommerce ──(5) status ─▶ /api/payments/status  ◀──────────┘ re-checks with Stripe, THEN marks the order paid
```

The shop asks this site to open a payment for one order (`POST /api/payments/create`, with the WooCommerce order id
as `orderId`) and sends the customer to `/pay?pi=…`, which names the shop as the seller and shows the order and
total before the card field. The customer's return, the ping and the order confirmation page all end in the same
place: the shop asks `POST /api/payments/status`, which reads Stripe, and only then does anything to the order.
`POST /api/payments/cancel` retires a stale payment before a replacement is opened (it refuses to touch one that is
paid), and `POST /api/payments/ping` lets the plugin's settings screen check the secret and the Stripe mode.

The ping goes out from two places, so the shop hears about a payment whichever happens first: Stripe's webhook
(`payment_intent.succeeded`, `payment_intent.payment_failed`, `charge.refunded`) and this site's own `/return` page.
If the shop was unreachable the webhook answers Stripe with an error and Stripe delivers again. Refunds are made in
the Stripe Dashboard; a full refund marks the WooCommerce order refunded, a partial one leaves a note.

**One shared secret** (`GATEWAY_API_SECRET`, 32+ characters) connects the sites in both directions, so guard it like a
payment key. The same value goes in the plugin's settings (WooCommerce > Settings > Payments > Hosted Card
Payments), together with this site's address. The plugin's settings screen shows the webhook address to put in
`STORE_WEBHOOK_URL` (default `{STORE_URL}/wp-json/hosted-card/v1/webhook`). Customers are only ever sent back to the
addresses in `STORE_URL` / `STORE_ALT_URLS`. The Stripe payment carries only the order reference, order number and a
return position, never the shop's address. Variables are in `.env.example`.

Test locally with Stripe **test** keys: fill `.env.local`, run `npm run dev` and
`stripe listen --forward-to localhost:3001/api/webhooks/stripe` (put its `whsec_…` in `STRIPE_WEBHOOK_SECRET`).
Test card `4242 4242 4242 4242`, any future date and CVC. `npm run test:gateway` runs the route checks against a
fake Stripe (setup is at the top of `scripts/gateway-test/run.mjs`). Refunds are made in the Stripe Dashboard.
To make the site indexable later, remove the `robots` metadata in `src/app/layout.tsx` and the `X-Robots-Tag`
header in `next.config.ts`, and add a sitemap. The bag, 404 and payment pages should stay noindex.

## Where things live

| What | Where |
| --- | --- |
| Products (all six) | `src/data/products.ts` |
| Ingredients (education + product links) | `src/data/ingredients.ts` |
| Morning / evening routines | `src/data/routines.ts` |
| FAQ questions and answers | `src/data/faqs.ts` |
| Customer reviews (empty; real ones only) | `src/data/reviews.ts` |
| Brand, shipping rules, nav, footer, social links | `src/config/site.ts` |
| Design tokens (palette, type, radii, motion) | `src/app/globals.css` |
| Homepage sections | `src/components/home/` |
| Cart state + localStorage | `src/lib/cart.ts`, `src/components/cart/` |

## Pages

`/`, `/shop` (filters, search, sorting, `?category=`, `?sort=`, `?q=`), `/products/[slug]`, `/cart`,
`/pages/about`, `/pages/ingredients`, `/pages/faq`, `/pages/contact`, `/pages/shipping-returns`,
`/pages/privacy-policy`, `/pages/terms` and `robots.txt`. Search also opens from the header (press `/` or Ctrl/Cmd+K).

## Design system

Follows the look of the Biolarus sibling site.

- **Palette:** ink `#0b0c0d`, white, paper `#f4f4f1`, lines `#e6e6e3`, grey `#4c4f53`, one teal accent `#3fa8a0`
  (`#24746e` where teal text sits on a light surface).
- **Type:** DM Sans for everything, with heavy headlines.
- **Shape:** pill buttons, 16px cards, 24px panels. Headlines end in a teal full stop.
- **Layout:** one white background with no dividers between sections, content up to 1800px wide, dark rounded
  feature panels, `--card-gap` between neighbouring cards, a dark footer, and a floating tab bar on phones
  (hidden on product and payment pages).
- **Logo:** `public/images/brand/biolarus-health-logo.svg` (dark) and `biolarus-health-logo-light.svg` (white),
  rendered through `src/components/ui/Logo.tsx`.

## Images

Every image is a file in `public/images/`; replace one with the same file name and no code changes are needed.
Paths, sizes and subjects are listed in [`public/images/README.md`](public/images/README.md), and prompts for
regenerating them are in [`IMAGE-PROMPTS.md`](IMAGE-PROMPTS.md).

## Before launch

- Confirm every ingredient list against the printed packs (the site calls them provisional).
- Confirm the SPF 50 / broad-spectrum claim with testing. Sunscreen is regulated as a drug in the United States.
- Confirm shipping rates, delivery times and the returns policy.
- Have the privacy policy and terms reviewed, and add the legal business name, address and governing law.
- Create the `support@biolarusskincare.com` mailbox.
- Connect online checkout and an email list service if wanted (both currently open an email instead).
