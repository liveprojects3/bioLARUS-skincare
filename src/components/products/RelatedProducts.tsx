import { ProductGrid } from "@/components/products/ProductGrid";
import { TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getRelatedProducts } from "@/data/products";

export function RelatedProducts({ slug }: { slug: string }) {
  const related = getRelatedProducts(slug, 4);

  return (
    <section aria-labelledby="related-heading" className="section-y">
      <Container>
        <div className="reveal mb-8 flex flex-wrap items-end justify-between gap-5">
          <SectionHeading id="related-heading" title="Pairs well with" />
          <TextLink href="/shop">Shop all skincare</TextLink>
        </div>
        <div className="reveal">
          <ProductGrid products={related} />
        </div>
      </Container>
    </section>
  );
}
