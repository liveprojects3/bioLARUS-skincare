import { getImageProps } from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { products } from "@/data/products";

const HERO_ALT =
  "Biolarus Health cleanser, serums, moisturizer and sunscreen on a stone ledge in soft window light.";

/**
 * Opening block: the wordmark with the statement beneath it. It takes half the
 * screen, so the product panel starts at the middle of the first view.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading">
      <Container className="flex h-[calc(50svh-var(--header-h)-1rem)] min-h-[15rem] flex-col items-center justify-center gap-6 text-center sm:gap-9">
        <div className="rise flex w-full justify-center">
          <Logo
            eager
            sizes="(min-width: 1024px) 800px, 84vw"
            className="h-auto w-[min(84vw,50rem)]"
          />
        </div>
        <h1 id="hero-heading" className="rise display-sm" style={{ animationDelay: "150ms" }}>
          Everyday skincare. <br className="sm:hidden" />
          Clear, formula by formula<span className="dot">.</span>
        </h1>
      </Container>
    </section>
  );
}

/** The dark product panel that follows the opening screen. */
export function HeroFeature() {
  /* The picture is cropped to fill a tall frame, so it is drawn wider than its column:
     ask for a file by that width, not by the column's. */
  const common = { alt: HERO_ALT, sizes: "(min-width: 1024px) max(75vw, 1440px), 100vw" };
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    ...common,
    width: 2400,
    height: 1340,
    src: "/images/brand/home-hero-desktop.webp",
  });
  const {
    props: { srcSet: mobileSrcSet, ...imgProps },
  } = getImageProps({
    ...common,
    width: 1200,
    height: 1136,
    src: "/images/brand/home-hero-mobile.webp",
  });

  const stats = [
    { value: String(products.length), label: "Everyday formulas" },
    { value: "4", label: "Steps at most" },
    { value: "AM·PM", label: "Two routines" },
  ];

  return (
    <Container as="section" id="formulas" aria-labelledby="formulas-heading">
      <div className="on-dark grid overflow-hidden rounded-panel bg-ink text-on-dark lg:grid-cols-12">
        <div className="order-2 flex flex-col justify-center p-6 sm:p-10 lg:order-1 lg:col-span-5 lg:p-14">
          <h2 id="formulas-heading" className="display-lg">
            Cleanse. Treat. <span className="accent">Protect</span>
            <span className="dot">.</span>
          </h2>
          <p className="lead mt-5 max-w-md text-on-dark/65">
            A small range built to work together. Each formula does one job, layers under the next
            and lists what is inside.
          </p>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t pt-6 hairline-light">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end">
                <dt className="meta mt-1 text-xs text-on-dark/55">{stat.label}</dt>
                <dd className="text-2xl font-semibold tracking-[-0.015em] sm:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <ButtonLink href="/shop" variant="light" size="lg">
              Shop the range
            </ButtonLink>
            <ButtonLink href="/pages/ingredients" variant="outline-light" size="lg">
              Meet the ingredients
            </ButtonLink>
          </div>
        </div>

        <div className="relative order-1 aspect-[1200/1136] lg:order-2 lg:col-span-7 lg:aspect-auto lg:min-h-[40rem]">
          <picture>
            <source media="(min-width: 1024px)" srcSet={desktopSrcSet} sizes={common.sizes} />
            <source srcSet={mobileSrcSet} sizes={common.sizes} />
            {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
            <img
              {...imgProps}
              className="absolute inset-0 h-full w-full object-cover lg:object-[82%_50%]"
              style={{ color: "transparent" }}
            />
          </picture>
        </div>
      </div>
    </Container>
  );
}
