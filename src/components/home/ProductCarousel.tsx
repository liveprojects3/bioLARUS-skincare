"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { getAllProducts, shopFilters, type ProductFilter } from "@/data/products";
import { filterProducts } from "@/lib/search";
import { cn } from "@/lib/utils";

const arrowClass =
  "grid size-11 place-items-center rounded-control border border-line transition-colors hover:border-ink";

/** "Explore our products": category chips over a snapping row of cards. */
export function ProductCarousel() {
  const [category, setCategory] = useState<"all" | ProductFilter>("all");
  const trackRef = useRef<HTMLUListElement>(null);
  const all = getAllProducts();
  const list = filterProducts(all, category);

  function scroll(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: "smooth" });
  }

  function choose(next: "all" | ProductFilter) {
    setCategory(next);
    trackRef.current?.scrollTo({ left: 0 });
  }

  return (
    <section aria-labelledby="explore-heading" className="section-y">
      <Container>
        <SectionHeading
          id="explore-heading"
          title="Explore our products"
          split
          description={`${all.length} formulas. ${siteConfig.shipping.handlingTime}.`}
        />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Show a category"
            className="no-scrollbar -mx-4 flex max-w-[calc(100%+2rem)] gap-2 overflow-x-auto px-4 sm:mx-0 sm:max-w-full sm:px-0"
          >
            {shopFilters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                aria-pressed={filter.id === category}
                onClick={() => choose(filter.id)}
                className={cn(
                  "h-10 shrink-0 rounded-control border px-4 text-[13px] font-medium transition-colors",
                  filter.id === category
                    ? "border-ink bg-ink text-canvas"
                    : "border-line hover:border-ink",
                )}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <ButtonLink href="/shop" variant="secondary">
              View all products
            </ButtonLink>
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Previous products"
              className={arrowClass}
            >
              <ChevronLeft aria-hidden className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Next products"
              className={arrowClass}
            >
              <ChevronRight aria-hidden className="size-4" />
            </button>
          </div>
        </div>

        <ul
          ref={trackRef}
          className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory scroll-px-4 gap-cards overflow-x-auto px-4 sm:mx-0 sm:scroll-px-0 sm:px-0"
        >
          {list.map((product) => (
            <li
              key={product.id}
              className="w-[72%] shrink-0 snap-start sm:w-[calc((100%-var(--card-gap))/2)] lg:w-[calc((100%-3*var(--card-gap))/4)]"
            >
              <ProductCard
                product={product}
                sizes="(min-width: 1024px) 23vw, (min-width: 640px) 47vw, 72vw"
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
