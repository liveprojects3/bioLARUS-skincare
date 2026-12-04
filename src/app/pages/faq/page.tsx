import type { Metadata } from "next";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { faqGroups } from "@/data/faqs";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers about Biolarus Health products and routines, ordering and payment, shipping and returns.",
  alternates: { canonical: "/pages/faq" },
};

export default function FaqPage() {
  return (
    <>
      <PageHeader
        crumb="FAQ"
        title="Frequently asked questions"
        intro="Routines, ingredients, payment and delivery, answered plainly."
      />
      <Container className="pb-[clamp(4rem,8vw,7rem)]">
        <div className="grid gap-8 pt-4 lg:grid-cols-12 lg:gap-12">
          <nav aria-label="Question categories" className="lg:col-span-3">
            <ul className="flex flex-wrap gap-2 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:flex-col lg:items-start lg:gap-1">
              {faqGroups.map((group) => (
                <li key={group.id}>
                  <a
                    href={`#${group.id}`}
                    className="inline-flex h-10 items-center rounded-control border border-line px-4 text-sm font-medium transition-colors hover:border-ink lg:border-transparent lg:hover:border-transparent lg:hover:bg-paper"
                  >
                    {group.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-12 lg:col-span-9">
            {faqGroups.map((group) => (
              <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`}>
                <h2 id={`${group.id}-heading`} className="display-sm mb-4">
                  {group.title}
                </h2>
                <Accordion
                  items={group.faqs.map((faq) => ({
                    id: faq.id,
                    title: faq.question,
                    content: faq.answer,
                  }))}
                />
              </section>
            ))}

            <div className="flex flex-col items-start gap-5 rounded-panel bg-paper p-7 sm:flex-row sm:items-center sm:justify-between">
              <p className="display-sm">Still stuck? Ask us directly.</p>
              <ButtonLink href="/pages/contact" arrow>
                Contact us
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
