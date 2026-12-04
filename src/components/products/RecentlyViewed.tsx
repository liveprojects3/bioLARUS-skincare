"use client";

import { useEffect, useSyncExternalStore } from "react";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProductBySlug, type Product } from "@/data/products";
import { recentStore, recordRecentlyViewed } from "@/lib/cart";

/** Records the current product as viewed. Renders nothing. */
export function RecordView({ slug }: { slug: string }) {
  useEffect(() => {
    recordRecentlyViewed(slug);
  }, [slug]);
  return null;
}

/**
 * Products the visitor looked at before this one. Hidden until there is
 * something to show, and always client-only (it reads localStorage).
 */
export function RecentlyViewed({ currentSlug }: { currentSlug: string }) {
  const slugs = useSyncExternalStore(
    recentStore.subscribe,
    recentStore.get,
    recentStore.getServer,
  );

  const products = slugs
    .filter((slug) => slug !== currentSlug)
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is Product => Boolean(p))
    .slice(0, 4);

  if (products.length === 0) return null;

  return (
    <section aria-labelledby="recent-heading" className="pb-[clamp(3.5rem,7vw,7rem)]">
      <Container>
        <SectionHeading
          id="recent-heading"
          title="Recently viewed"
          className="mb-8"
        />
        <ProductGrid products={products} />
      </Container>
    </section>
  );
}
