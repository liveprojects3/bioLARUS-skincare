import Link from "next/link";
import { ProductPurchase } from "@/components/products/ProductPurchase";
import { siteConfig } from "@/config/site";
import { getIngredientBySlugs } from "@/data/ingredients";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/utils";

/** Buy column of the product page: identity, benefits, key ingredients, purchase. */
export function ProductInfo({ product }: { product: Product }) {
  const ingredients = getIngredientBySlugs(product.keyIngredients);
  const { freeThreshold, returnDays } = siteConfig.shipping;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2.5">
        {product.badges?.map((badge) => (
          <span key={badge} className="meta rounded-control border border-line px-2.5 py-1 text-xs">
            {badge}
          </span>
        ))}
      </div>

      <h1 className="display-lg mt-4">
        {product.name}
        <span className="dot">.</span>
      </h1>

      <p className="mt-4 flex items-baseline gap-3">
        <span className="text-2xl font-semibold tabular-nums">
          {formatPrice(product.price)}
        </span>
        <span className="meta text-muted">{product.size}</span>
      </p>

      <p className="lead mt-5 text-muted">{product.shortDescription}</p>

      <ul className="mt-6 border-t hairline">
        {product.benefits.map((benefit) => (
          <li key={benefit} className="flex items-baseline gap-3 border-b py-3 text-[15px] hairline">
            <span aria-hidden className="size-1.5 shrink-0 -translate-y-0.5 rounded-full bg-teal" />
            {benefit}
          </li>
        ))}
      </ul>

      <p className="meta mb-3 mt-7 text-muted">Key ingredients</p>
      <ul className="flex flex-wrap gap-2">
        {ingredients.map((ingredient) => (
          <li key={ingredient.slug}>
            <Link
              href={`/pages/ingredients#${ingredient.slug}`}
              className="inline-flex h-9 items-center rounded-control border border-line px-4 text-[13px] font-medium transition-colors duration-200 hover:border-ink"
            >
              {ingredient.name}
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <ProductPurchase product={product} />
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-2">
        {[
          ["Free shipping", `Orders over $${freeThreshold}`],
          ["Dispatch", "1–2 business days"],
          ["Returns", `${returnDays} days, unopened`],
        ].map(([term, value]) => (
          <div key={term} className="rounded-card bg-paper px-3 py-3.5">
            <dt className="text-[13px] font-semibold">{term}</dt>
            <dd className="mt-0.5 text-[12.5px] leading-snug text-muted">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
