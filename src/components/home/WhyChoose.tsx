import { ListChecks, MessageCircle, Route } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

const reasons = [
  {
    icon: ListChecks,
    title: "Everything listed",
    text: "Each product page names its key ingredients, explains them in plain language and shows the full list.",
  },
  {
    icon: Route,
    title: "A routine that fits",
    text: "Four steps at most, morning or evening, with one product for each and directions you can follow half awake.",
  },
  {
    icon: MessageCircle,
    title: "A way to reach us",
    text: `Questions about a formula or an order go to ${siteConfig.supportEmail}.`,
  },
];

export function WhyChoose() {
  return (
    <section aria-labelledby="why-heading" className="section-y">
      <Container>
        <SectionHeading
          id="why-heading"
          align="center"
          title={`Why choose ${siteConfig.shortName}`}
          dot={false}
          description="What you can count on, from the first product page to the last step of the routine."
        />
        <ul className="reveal mt-12 grid gap-cards md:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-panel bg-paper p-8 lg:p-10">
              <span className="grid size-11 place-items-center rounded-card bg-ink text-on-dark">
                <Icon aria-hidden className="size-5" strokeWidth={1.75} />
              </span>
              <h3 className="mt-8 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted [overflow-wrap:anywhere]">
                {text}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
