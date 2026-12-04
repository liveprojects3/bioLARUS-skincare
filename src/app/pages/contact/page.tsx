import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Write to Biolarus Health about a product, a routine, an order or a return.",
  alternates: { canonical: "/pages/contact" },
};

const topics = [
  {
    title: "Products and routines",
    text: "Tell us your skin type and what you already use, and we will point you to a place to start.",
    subject: "Product question",
  },
  {
    title: "Orders and delivery",
    text: "Include your order number so we can find it quickly.",
    subject: "Order question",
  },
  {
    title: "Returns",
    text: `Unopened items can come back within ${siteConfig.shipping.returnDays} days. Send your order number and we will reply with instructions.`,
    subject: "Return request",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumb="Contact"
        title="Talk to us"
        intro="Questions about a formula, an order or building a routine all go to one inbox."
      />
      <Container className="pb-[clamp(4rem,8vw,7rem)]">
        <div className="grid gap-2.5 lg:grid-cols-12">
          <div className="on-dark flex flex-col justify-center rounded-panel bg-ink p-7 text-on-dark sm:p-10 lg:col-span-7">
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className="display-md underline decoration-on-dark/25 underline-offset-8 [overflow-wrap:anywhere] hover:decoration-teal"
            >
              {siteConfig.supportEmail.split("@")[0]}@
              <wbr />
              {siteConfig.supportEmail.split("@")[1]}
            </a>
            <p className="mt-6 max-w-md text-on-dark/65">
              Nothing we send is medical advice. If you have a skin condition or a reaction, speak
              with a doctor or dermatologist.
            </p>
          </div>
          <div className="relative min-h-[18rem] overflow-hidden rounded-panel bg-paper lg:col-span-5 lg:min-h-[26rem]">
            <Image
              src="/images/brand/newsletter-banner.webp"
              alt="Soft leaf shadows across a pale teal wall."
              fill
              loading="eager"
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <ul className="mt-2.5 grid gap-2.5 md:grid-cols-3">
          {topics.map((topic) => (
            <li key={topic.title} className="flex flex-col rounded-panel border border-line p-6">
              <h2 className="display-sm">{topic.title}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{topic.text}</p>
              <a
                href={`mailto:${siteConfig.supportEmail}?subject=${encodeURIComponent(topic.subject)}`}
                className="mt-auto pt-5 text-sm font-medium underline underline-offset-4"
              >
                Write about this
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-2.5">
          <ButtonLink href="/pages/faq" variant="secondary">
            Read the FAQ
          </ButtonLink>
          <ButtonLink href="/pages/shipping-returns" variant="secondary">
            Shipping &amp; returns
          </ButtonLink>
        </div>
      </Container>
    </>
  );
}
