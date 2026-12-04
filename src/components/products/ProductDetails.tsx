import Link from "next/link";
import { ProductTabs } from "@/components/products/ProductTabs";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { getIngredientBySlugs } from "@/data/ingredients";
import type { Product } from "@/data/products";

/** The tabbed block under the buy column: overview, ingredients, use, delivery. */
export function ProductDetails({ product }: { product: Product }) {
  const key = getIngredientBySlugs(product.keyIngredients);
  const { region, freeThreshold, flatRate, handlingTime, deliveryTime, returnDays } =
    siteConfig.shipping;

  const facts = [
    ["Category", product.category],
    ["Size", product.size],
    ["Skin types", product.skinTypes.join(", ")],
    ["When to use", product.usage],
    ["Product ID", product.id.toUpperCase()],
  ];

  return (
    <section aria-label="Product details" className="pt-6">
      <Container>
        <ProductTabs
          tabs={[
            {
              id: "overview",
              label: "Overview",
              content: (
                <div className="grid gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-6">
                    <h2 className="display-sm">About {product.name}</h2>
                    <div className="mt-4 space-y-4 leading-[1.75] text-muted">
                      {product.description.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                  <dl className="self-start rounded-panel border border-line px-5 lg:col-span-5 lg:col-start-8">
                    {facts.map(([term, value]) => (
                      <div
                        key={term}
                        className="flex items-baseline justify-between gap-6 border-b py-3.5 last:border-b-0 hairline"
                      >
                        <dt className="meta text-muted">{term}</dt>
                        <dd className="text-right text-sm font-medium">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ),
            },
            {
              id: "ingredients",
              label: "Ingredients",
              content: (
                <div className="grid gap-8 lg:grid-cols-12">
                  <ul className="grid gap-2.5 lg:col-span-7">
                    {key.map((ingredient) => (
                      <li key={ingredient.slug} className="rounded-card border border-line p-5">
                        <h2 className="display-sm">{ingredient.name}</h2>
                        <p className="meta mt-1 text-muted">{ingredient.type}</p>
                        <p className="mt-2 text-[15px] leading-relaxed text-muted">
                          {ingredient.detail}
                        </p>
                        <Link
                          href={`/pages/ingredients#${ingredient.slug}`}
                          className="mt-3 inline-block text-sm font-medium underline underline-offset-4"
                        >
                          More about {ingredient.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="self-start rounded-panel bg-paper p-6 lg:col-span-5">
                    <h2 className="meta">Full ingredient list</h2>
                    <p className="mt-4 text-[15px] leading-[1.85]">
                      {product.fullIngredients.join(", ")}.
                    </p>
                    <p className="mt-5 border-t pt-4 text-[13px] leading-relaxed text-muted hairline">
                      {product.ingredientsNote}
                    </p>
                  </div>
                </div>
              ),
            },
            {
              id: "use",
              label: "How to use",
              content: (
                <div>
                  <p className="meta mb-4 text-muted">{product.usage}</p>
                  <ol className="grid gap-2.5 md:grid-cols-3">
                    {product.directions.map((step, i) => (
                      <li key={step} className="rounded-panel bg-ink p-6 text-on-dark">
                        <span className="font-mono text-sm text-teal">0{i + 1}</span>
                        <p className="mt-8 text-lg font-medium leading-snug">
                          {step}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              ),
            },
            {
              id: "delivery",
              label: "Delivery",
              content: (
                <div className="max-w-2xl space-y-4 leading-[1.75] text-muted">
                  <p>
                    We ship within the {region}. Standard shipping is free on orders over $
                    {freeThreshold}; below that it is a flat ${flatRate}. {handlingTime}, and
                    delivery typically takes {deliveryTime}.
                  </p>
                  <p>
                    Unopened items can be returned within {returnDays} days.{" "}
                    <Link
                      href="/pages/shipping-returns"
                      className="font-medium text-ink underline underline-offset-4"
                    >
                      Read the full policy
                    </Link>
                    .
                  </p>
                </div>
              ),
            },
          ]}
        />
      </Container>
    </section>
  );
}
