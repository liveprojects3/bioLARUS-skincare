import { Mail, PackageCheck, RotateCcw, Truck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/config/site";

const { freeThreshold, flatRate, region, deliveryTime, returnDays } = siteConfig.shipping;

const items = [
  {
    icon: Truck,
    title: `Free shipping over $${freeThreshold}`,
    text: `Standard shipping within the ${region}, or a flat $${flatRate} below that.`,
  },
  {
    icon: PackageCheck,
    title: "Dispatched in 1–2 business days",
    text: `Delivery typically takes ${deliveryTime}.`,
  },
  {
    icon: RotateCcw,
    title: `${returnDays}-day returns`,
    text: "Unopened items can be returned for a refund to your original payment method.",
  },
  {
    icon: Mail,
    title: "Straight answers",
    text: `Write to ${siteConfig.supportEmail} about a product, a routine or an order.`,
  },
];

/** A dark title card beside four numbered promises about ordering. */
export function Expectations() {
  return (
    <section aria-labelledby="expect-heading" className="pb-[clamp(2.75rem,4.5vw,4.75rem)]">
      <Container>
        <div className="reveal grid gap-cards lg:grid-cols-12">
          <div className="on-dark flex min-h-[16rem] flex-col justify-end gap-10 rounded-panel bg-ink p-7 text-on-dark sm:p-9 lg:col-span-4">
            <div>
              <h2 id="expect-heading" className="display-md">
                What to expect when you order from
              </h2>
              <Logo variant="light" className="mt-5 h-[19px]" />
            </div>
          </div>
          <ol className="grid gap-cards sm:grid-cols-2 lg:col-span-8">
            {items.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-panel border border-line p-7 lg:p-8">
                <Icon aria-hidden className="size-5" strokeWidth={1.75} />
                <h3 className="mt-8 text-[1.05rem] font-semibold leading-snug">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted [overflow-wrap:anywhere]">
                  {text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
