"use client";

import { useCart } from "@/components/cart/CartProvider";
import { CartItem } from "@/components/cart/CartItem";
import { CartSummary } from "@/components/cart/CartSummary";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { getFeaturedProducts } from "@/data/products";

export function CartView() {
  const { lines, count, clear } = useCart();
  const empty = lines.length === 0;

  return (
    <>
      <PageHeader
        crumb="Bag"
        title="Your bag"
        intro={empty ? undefined : `${count} ${count === 1 ? "item" : "items"}`}
      />
      <Container className="pb-[clamp(4rem,8vw,7rem)]">
        {empty ? (
          <section aria-labelledby="empty-heading" className="pt-4">
            <h2 id="empty-heading" className="display-md">
              Nothing here yet<span className="dot">.</span>
            </h2>
            <p className="lead mt-4 max-w-lg text-muted">
              Your bag is empty. Begin with the essentials below, or browse the full range.
            </p>
            <div className="mt-7">
              <ButtonLink href="/shop" size="lg" arrow>
                Shop skincare
              </ButtonLink>
            </div>

            <p className="meta mb-4 mt-14 text-muted">Start with the essentials</p>
            <ProductGrid products={getFeaturedProducts(4)} priorityCount={4} />
          </section>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-14">
            <section aria-label="Items in your bag">
              <ul>
                {lines.map((line) => (
                  <CartItem key={line.product.slug} line={line} variant="page" />
                ))}
              </ul>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-5">
                <ButtonLink href="/shop" variant="secondary" size="sm">
                  Continue shopping
                </ButtonLink>
                <button
                  type="button"
                  onClick={clear}
                  className="py-2 text-sm text-muted underline-offset-4 hover:text-ink hover:underline"
                >
                  Clear bag
                </button>
              </div>
            </section>

            <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:self-start lg:pt-6">
              <CartSummary />
            </div>
          </div>
        )}
      </Container>
    </>
  );
}
