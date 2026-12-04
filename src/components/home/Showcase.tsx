"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FocusEvent, type PointerEvent } from "react";
import { Pause, Play } from "lucide-react";
import { AddToBagPill } from "@/components/products/AddToBagPill";
import { TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getIngredientBySlugs } from "@/data/ingredients";
import { getProductBySlug, type Product } from "@/data/products";
import { cn } from "@/lib/utils";

const SLUGS = ["pure-balance-gel-cleanser", "barrier-repair-moisturizer", "daily-veil-spf-50"];

/** How long each product stays on screen. */
const INTERVAL_MS = 4000;

/**
 * One product at a time, large, with its facts beside it. It moves on every four
 * seconds while it is on screen, and holds still while the visitor is using its
 * controls or after they press pause.
 */
export function Showcase() {
  const items = SLUGS.map((slug) => getProductBySlug(slug)).filter((p): p is Product => Boolean(p));
  const count = items.length;
  const sectionRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const running = onScreen && !stopped && !hovering && !focused;

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), {
      threshold: 0.25,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // `index` is a dependency so that choosing a product restarts the four seconds.
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [running, index, count]);

  /* Holding applies to the controls only, so nothing changes under a click. */
  const hold = {
    onPointerEnter: (event: PointerEvent) => {
      if (event.pointerType === "mouse") setHovering(true);
    },
    onPointerLeave: () => setHovering(false),
    onFocus: (event: FocusEvent) => {
      if (event.target.matches(":focus-visible")) setFocused(true);
    },
    onBlur: () => setFocused(false),
  };

  return (
    <section aria-labelledby="showcase-heading" className="section-y">
      <Container>
        <div ref={sectionRef}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              id="showcase-heading"
              title="Three you will use every day"
              description="Cleanse, moisturize and protect: the steps worth never skipping."
            />
            <div className="flex w-full items-center gap-4 sm:w-auto" {...hold}>
              <div role="group" aria-label="Choose a product" className="flex flex-1 gap-4 sm:gap-6">
                {items.map((item, i) => (
                  <button
                    key={item.slug}
                    type="button"
                    aria-pressed={i === index}
                    aria-label={item.name}
                    onClick={() => setIndex(i)}
                    className={cn(
                      "flex-1 py-2 text-left text-sm font-semibold transition-colors sm:w-32 sm:flex-none",
                      i === index ? "text-ink" : "text-muted-2 hover:text-ink",
                    )}
                  >
                    {item.category}
                    <span className="mt-2 block h-[3px] overflow-hidden rounded-full bg-surface">
                      {i === index && (
                        <span
                          key={`${index}-${running}`}
                          className={cn("block h-full bg-ink", running && "progress-fill")}
                          style={running ? { animationDuration: `${INTERVAL_MS}ms` } : undefined}
                        />
                      )}
                    </span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setStopped((value) => !value)}
                aria-label={stopped ? "Play the product slideshow" : "Pause the product slideshow"}
                className="grid size-10 shrink-0 place-items-center rounded-full bg-paper transition-colors hover:bg-surface"
              >
                {stopped ? (
                  <Play aria-hidden className="size-4" strokeWidth={2} />
                ) : (
                  <Pause aria-hidden className="size-4" strokeWidth={2} />
                )}
              </button>
            </div>
          </div>

          <div className="mt-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            {/* All slides share one grid cell, so the section keeps its height as they change. */}
            <div className="order-2 grid lg:order-1" aria-live={running ? "off" : "polite"}>
              {items.map((item, i) => {
                const specs = [
                  ["Size", item.size],
                  ["When", item.usage],
                  ["Skin types", item.skinTypes.join(", ")],
                  [
                    "Key ingredients",
                    getIngredientBySlugs(item.keyIngredients)
                      .map((ingredient) => ingredient.name)
                      .join(", "),
                  ],
                ];
                return (
                  <div
                    key={item.slug}
                    className={cn(
                      "col-start-1 row-start-1 transition-[opacity,visibility] duration-500",
                      i === index ? "visible opacity-100" : "invisible opacity-0",
                    )}
                  >
                    <p className="display-lg">
                      {item.name}
                      <span className="dot">.</span>
                    </p>
                    <p className="lead mt-4 max-w-md text-muted">{item.shortDescription}</p>
                    <dl className="mt-7">
                      {specs.map(([term, value]) => (
                        <div
                          key={term}
                          className="flex items-baseline justify-between gap-6 border-b py-3.5 last:border-b-0 hairline"
                        >
                          <dt className="meta shrink-0 text-muted">{term}</dt>
                          <dd className="text-right text-sm font-semibold">{value}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3" {...hold}>
                      <AddToBagPill
                        slug={item.slug}
                        name={item.name}
                        price={item.price}
                        className="h-[3.25rem] px-6"
                      />
                      <TextLink href={`/products/${item.slug}`}>View product</TextLink>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="relative order-1 mx-auto aspect-[4/5] w-full max-w-[40rem] overflow-hidden rounded-panel bg-paper lg:order-2">
              {items.map((item, i) => (
                <Image
                  key={item.slug}
                  src={item.image.src}
                  alt={item.image.alt}
                  aria-hidden={i !== index}
                  fill
                  sizes="(min-width: 1024px) 640px, 100vw"
                  className={cn(
                    "object-cover transition-opacity duration-700",
                    i === index ? "opacity-100" : "opacity-0",
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
