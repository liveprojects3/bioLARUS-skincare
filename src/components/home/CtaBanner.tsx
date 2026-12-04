import { Container } from "@/components/ui/Container";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";

/** Big closing card: one line, one button, one texture. */
export function CtaBanner() {
  return (
    <Container as="section" aria-labelledby="cta-heading" className="pt-cards">
      <div className="on-dark grid overflow-hidden rounded-panel bg-ink-2 text-on-dark lg:grid-cols-12">
        <div className="flex flex-col justify-center p-6 py-12 sm:p-10 lg:col-span-7 lg:p-16">
          <h2 id="cta-heading" className="display-xl max-w-[12ch]">
            A routine you can actually follow<span className="dot">.</span>
          </h2>
          <p className="lead mt-5 max-w-md text-on-dark/65">
            Start with a cleanser, a serum, a moisturizer and sunscreen. Add a treatment when you
            are ready.
          </p>
          <div className="mt-8">
            <ButtonLink href="/shop" variant="light" size="lg" arrow>
              Shop now
            </ButtonLink>
          </div>
        </div>
        <div className="relative min-h-[20rem] lg:col-span-5 lg:min-h-[34rem]">
          <Image
            src="/images/brand/brand-texture-editorial.webp"
            alt="A thick swatch of pale cream spread across a dark teal surface."
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </Container>
  );
}
