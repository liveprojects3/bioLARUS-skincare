/** Questions and answers shown on the homepage and the FAQ page. */
import { siteConfig } from "@/config/site";

export interface Faq {
  id: string;
  question: string;
  answer: string;
}

export interface FaqGroup {
  id: string;
  title: string;
  faqs: Faq[];
}

const { freeThreshold, flatRate, handlingTime, deliveryTime, region, returnDays } =
  siteConfig.shipping;

export const faqGroups: FaqGroup[] = [
  {
    id: "routine",
    title: "Products & routine",
    faqs: [
      {
        id: "start",
        question: "Where should I start?",
        answer:
          "Start with four: Pure Balance Gel Cleanser, Cloudburst Hydrating Serum, Barrier Repair Moisturizer and, in the morning, Daily Veil SPF 50. Add an evening treatment once that feels easy.",
      },
      {
        id: "skin-type",
        question: "How do I know what suits my skin?",
        answer:
          "Every product page lists the skin types it is designed for, its key ingredients and the full ingredient list. If you have a skin condition or a concern, speak with a dermatologist first.",
      },
      {
        id: "layering",
        question: "What order do I apply everything in?",
        answer:
          "Cleanser, serum, moisturizer, and sunscreen last in the morning. Bring in one new product at a time and patch test it before you use it on your face.",
      },
      {
        id: "ingredients",
        question: "Are the ingredient lists final?",
        answer:
          "The lists on this site are provisional. The label on your pack is the final word, so please check it before use.",
      },
    ],
  },
  {
    id: "ordering",
    title: "Ordering & payment",
    faqs: [
      {
        id: "checkout",
        question: "Can I order online today?",
        answer: `Online checkout on this storefront isn't open yet. You can build a bag, which stays saved in your browser, and write to ${siteConfig.supportEmail} to ask about ordering.`,
      },
      {
        id: "pay-page",
        question: "Why was I sent here to pay for an order?",
        answer:
          "Some orders are paid on our secure payment page. The page names the seller, the order and the total before you enter anything, and that seller's terms and refund policy apply.",
      },
      {
        id: "card-details",
        question: "Do you see my card details?",
        answer:
          "No. Card and wallet details are entered in Stripe's secure form and never reach our servers.",
      },
    ],
  },
  {
    id: "delivery",
    title: "Shipping & returns",
    faqs: [
      {
        id: "cost",
        question: "What does shipping cost?",
        answer: `Standard shipping is free on orders over $${freeThreshold}. Below that it is a flat $${flatRate}. We ship within the ${region}.`,
      },
      {
        id: "dispatch",
        question: "How soon will my order arrive?",
        answer: `${handlingTime}. Delivery typically takes ${deliveryTime}.`,
      },
      {
        id: "returns",
        question: "Can I return a product?",
        answer: `Yes. Unopened items can be returned within ${returnDays} days of delivery. Write to us with your order number to start.`,
      },
    ],
  },
];

/** The handful shown on the homepage. */
export const homeFaqs: Faq[] = faqGroups
  .flatMap((group) => group.faqs)
  .filter((faq) => ["start", "skin-type", "layering", "cost", "returns"].includes(faq.id));
