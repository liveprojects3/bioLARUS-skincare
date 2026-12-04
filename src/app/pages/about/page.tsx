import type { Metadata } from "next";
import Image from "next/image";
import { RangeFeature } from "@/components/products/RangeFeature";
import { ButtonLink } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { ingredients } from "@/data/ingredients";
import { products } from "@/data/products";
import { routines } from "@/data/routines";

export const metadata: Metadata = {
  title: "About",
  description:
    "Biolarus Health makes everyday skincare you can read: one job per formula, every ingredient list on the page and a routine of four steps at most.",
  alternates: { canonical: "/pages/about" },
  openGraph: {
    title: `About | ${siteConfig.name}`,
    description: "One job per formula. Every ingredient named. A routine you can keep.",
    url: "/pages/about",
  },
};

const facts = [
  { value: String(products.length), label: "Everyday formulas" },
  { value: String(ingredients.length), label: "Key ingredients explained" },
  { value: String(routines.length), label: "Routines, morning and evening" },
  { value: String(siteConfig.shipping.returnDays), label: "Day returns on unopened items" },
];

const anatomy = [
  { title: "Product name", text: "What you will call it, and what it is: serum, cleanser, moisturizer." },
  { title: "The leads", text: "The ingredients doing the work, named on the front of the pack." },
  { title: "When to use", text: "Morning, evening or both, so you never have to guess." },
  { title: "Size", text: "In millilitres and fluid ounces." },
];

const rules = [
  {
    title: "One job each",
    text: "A formula that tries to do everything is hard to judge. Ours each take one job, so you can tell whether it is earning its place.",
  },
  {
    title: "Nothing to decode",
    text: "Plain language for what an ingredient does, and the full list for anyone who wants to check.",
  },
  {
    title: "Built to repeat",
    text: "Skin responds to what you do most days. A short routine you keep beats a long one you drop.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Container className="pt-6 sm:pt-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
        <h1 className="display-xl mt-10 max-w-[18ch] sm:mt-16">
          We make skincare you can read.{" "}
          <span className="accent">One job per formula, every ingredient named</span>
          <span className="dot">.</span>
        </h1>
        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 pt-2 sm:mt-16 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse justify-end">
              <dt className="meta mt-2 text-muted">{fact.label}</dt>
              <dd className="text-4xl font-semibold tracking-[-0.025em] sm:text-5xl">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Container>

      {/* Label anatomy */}
      <Container as="section" aria-labelledby="anatomy-heading" className="pt-[clamp(3.5rem,7vw,6rem)]">
        <div className="on-dark grid overflow-hidden rounded-panel bg-ink text-on-dark lg:grid-cols-2">
          <div className="relative aspect-square">
            <Image
              src="/images/brand/about-editorial.webp"
              alt="A Biolarus Health Cloudburst serum bottle on a glass ledge beside a smooth stone."
              fill
              loading="eager"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-16">
            <SectionHeading
              id="anatomy-heading"
              title="What the label tells you"
              tone="light"
            />
            <ol className="mt-8 border-t hairline-light">
              {anatomy.map((item) => (
                <li
                  key={item.title}
                  className="border-b py-4 last:border-b-0 hairline-light"
                >
                  <span>
                    <span className="block font-semibold">{item.title}</span>
                    <span className="block text-sm text-on-dark/60">{item.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>

      {/* Three rules */}
      <section aria-labelledby="rules-heading" className="section-y">
        <Container>
          <SectionHeading id="rules-heading" title="Three rules" />
          <ol className="reveal mt-9 grid gap-2.5 md:grid-cols-3">
            {rules.map((rule) => (
              <li key={rule.title} className="rounded-panel bg-paper p-7">
                <h3 className="display-sm">{rule.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{rule.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* The range */}
      <Container as="section" aria-labelledby="range-heading" className="pb-[var(--card-gap)]">
        <RangeFeature>
          <div>
            <h2 id="range-heading" className="display-md">
              {siteConfig.tagline.replace(/\.$/, "")}
              <span className="dot">.</span>
            </h2>
            <p className="mt-4 max-w-xl text-muted">
              A gel cleanser, two serums, a barrier moisturizer, SPF 50 and an overnight mask. That
              is the whole range, and it is enough for a complete day.
            </p>
          </div>
          <ButtonLink href="/shop" size="lg" arrow>
            Shop the range
          </ButtonLink>
        </RangeFeature>
      </Container>
    </>
  );
}
