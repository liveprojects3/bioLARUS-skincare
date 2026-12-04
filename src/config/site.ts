/**
 * Central site configuration for Biolarus Health.
 * Anything brand-, shipping- or link-related that may change later lives here.
 */

export const siteConfig = {
  name: "Biolarus Health",
  shortName: "Biolarus",
  domain: "biolarusskincare.com",
  url: "https://biolarusskincare.com",
  tagline: "Clear formulas. Simple routines.",
  supportingLine: "Everyday skincare you can read, one formula at a time.",
  description:
    "Biolarus Health makes everyday skincare with one clear job per formula: a gel cleanser, two serums, a barrier moisturizer, SPF 50 and an overnight mask, with every ingredient list on the page.",
  locale: "en_US",
  currency: "USD",
  supportEmail: "support@biolarusskincare.com",

  /** Shipping rules used by the cart and shown on the policy pages. */
  shipping: {
    freeThreshold: 50,
    flatRate: 5,
    handlingTime: "Ships within 1–2 business days",
    deliveryTime: "3–5 business days after dispatch",
    region: "United States",
    returnDays: 30,
  },

  /** Hard limit for a single cart line. */
  maxQuantityPerLine: 10,

  announcement: {
    message: "Free U.S. shipping on orders over $50",
    detail: "Ships within 1–2 business days",
  },

  /** Primary navigation (desktop + mobile). */
  nav: [
    { label: "Shop", href: "/shop" },
    { label: "Ingredients", href: "/pages/ingredients" },
    { label: "About", href: "/pages/about" },
    { label: "FAQ", href: "/pages/faq" },
    { label: "Contact", href: "/pages/contact" },
  ],

  /** Shop sub-navigation, used by the mobile menu and footer. */
  shopLinks: [
    { label: "All skincare", href: "/shop" },
    { label: "Cleansers", href: "/shop?category=cleansers" },
    { label: "Serums", href: "/shop?category=serums" },
    { label: "Moisturizers", href: "/shop?category=moisturizers" },
    { label: "Sunscreen", href: "/shop?category=sunscreen" },
    { label: "Treatments", href: "/shop?category=treatments" },
  ],

  companyLinks: [
    { label: "About", href: "/pages/about" },
    { label: "Ingredients", href: "/pages/ingredients" },
    { label: "Contact", href: "/pages/contact" },
  ],

  supportLinks: [
    { label: "FAQ", href: "/pages/faq" },
    { label: "Shipping & returns", href: "/pages/shipping-returns" },
    { label: "Your bag", href: "/cart" },
  ],

  legalLinks: [
    { label: "Privacy policy", href: "/pages/privacy-policy" },
    { label: "Terms of service", href: "/pages/terms" },
  ],

  /** Add `{ label, href }` entries once real profiles exist. Nothing is shown while this is empty. */
  social: [] as { label: string; href: string }[],
} as const;

export type SiteConfig = typeof siteConfig;
