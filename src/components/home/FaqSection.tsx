import { Accordion } from "@/components/ui/Accordion";
import { TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeFaqs } from "@/data/faqs";

export function FaqSection() {
  return (
    <section aria-labelledby="faq-heading" className="section-y">
      <Container className="max-w-[68rem]">
        <SectionHeading
          id="faq-heading"
          align="center"
          title="Frequently asked questions"
          description="Quick answers about routines, ingredients and orders."
        />
        <Accordion
          className="mt-9"
          name="home-faq"
          items={homeFaqs.map((faq) => ({ id: faq.id, title: faq.question, content: faq.answer }))}
        />
        <div className="mt-6 text-center">
          <TextLink href="/pages/faq">See all questions</TextLink>
        </div>
      </Container>
    </section>
  );
}
