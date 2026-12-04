"use client";

import Image from "next/image";
import { useState } from "react";
import { AddToBagPill } from "@/components/products/AddToBagPill";
import { QuantitySelector } from "@/components/products/QuantitySelector";
import { TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getAllProducts } from "@/data/products";
import { cn, formatPrice } from "@/lib/utils";

/** Pick any formula, set a quantity and add it, without leaving the page. */
export function QuickBuy() {
  const products = getAllProducts();
  const [slug, setSlug] = useState(products[1].slug);
  const [quantity, setQuantity] = useState(1);
  const product = products.find((p) => p.slug === slug) ?? products[0];

  return (
    <section aria-labelledby="quickbuy-heading" className="section-y">
      <Container>
        <SectionHeading
          id="quickbuy-heading"
          title="Quick buy"
          description="Pick a formula, set the quantity and add it without leaving the page."
          split
        />

        <div className="mt-10 grid items-stretch gap-cards lg:grid-cols-[minmax(0,36rem)_minmax(0,1fr)]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-panel bg-paper">
            <Image
              src={product.image.src}
              alt={product.image.alt}
              fill
              sizes="(min-width: 1024px) 576px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col rounded-panel bg-paper p-6 sm:p-10 lg:p-14">
            <p className="meta mb-3 text-muted">Choose a formula</p>
            <div role="group" aria-label="Choose a formula" className="flex flex-wrap gap-2">
              {products.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  aria-pressed={item.slug === slug}
                  onClick={() => {
                    setSlug(item.slug);
                    setQuantity(1);
                  }}
                  className={cn(
                    "h-10 rounded-control border px-4 text-[13px] font-medium transition-colors",
                    item.slug === slug
                      ? "border-ink bg-ink text-canvas"
                      : "border-line bg-canvas hover:border-ink",
                  )}
                >
                  {item.name}
                </button>
              ))}
            </div>

            <div className="mt-8" aria-live="polite">
              <p className="display-md">
                {product.name}
                <span className="dot">.</span>
              </p>
              <p className="meta mt-3 text-muted">
                {product.category} · {product.size} · {formatPrice(product.price)}
              </p>
              <p className="mt-4 max-w-md text-muted">{product.shortDescription}</p>
            </div>

            <div className="mt-auto pt-8">
              <div className="flex items-center gap-2.5">
                <QuantitySelector value={quantity} onChange={setQuantity} label={product.name} />
                <AddToBagPill
                  slug={product.slug}
                  name={product.name}
                  price={product.price}
                  quantity={quantity}
                  className="h-[3.25rem] flex-1 text-[15px]"
                />
              </div>
              <TextLink href={`/products/${product.slug}`} className="mt-4">
                View details
              </TextLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
