import Image from "next/image";
import Link from "next/link";
import { AddToBagPill } from "@/components/products/AddToBagPill";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  /** `sizes` hint for next/image, matched to the grid the card lives in. */
  sizes?: string;
  /** Above-the-fold image: loads eagerly instead of lazily. */
  eager?: boolean;
  className?: string;
}

/** Soft bordered card: photo, name, and a full-width price pill. */
export function ProductCard({
  product,
  sizes = "(min-width: 1024px) 23vw, 47vw",
  eager,
  className,
}: ProductCardProps) {
  const href = `/products/${product.slug}`;
  const badge = product.badges?.[0];

  return (
    <article
      className={cn(
        "group/card flex h-full flex-col rounded-panel border border-line bg-canvas p-2 sm:p-3",
        className,
      )}
    >
      <div className="relative overflow-hidden rounded-card bg-paper">
        <Link href={href} tabIndex={-1} aria-hidden className="block">
          <div className="relative aspect-[4/5]">
            <Image
              src={product.image.src}
              alt={product.image.alt}
              fill
              sizes={sizes}
              loading={eager ? "eager" : undefined}
              className="object-cover transition-transform duration-[1100ms] ease-[var(--ease-out-quint)] group-hover/card:scale-[1.04]"
            />
          </div>
        </Link>

        {badge && (
          <span className="meta pointer-events-none absolute left-2.5 top-2.5 rounded-control bg-canvas px-2.5 py-1 text-xs text-ink">
            {badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-1.5 pb-1.5 pt-4 sm:px-2">
        <h3 className="text-[15px] font-semibold leading-snug sm:text-[1.15rem]">
          <Link href={href} className="hover:underline hover:underline-offset-4">
            {product.name}
          </Link>
        </h3>
        <p className="meta mt-1 text-muted">
          {product.category} · {product.size}
        </p>
        <p className="mt-1.5 hidden text-sm leading-relaxed text-muted sm:line-clamp-2">
          {product.shortDescription}
        </p>
        <div className="mt-auto pt-3">
          <AddToBagPill
            slug={product.slug}
            name={product.name}
            price={product.price}
            className="w-full gap-2 px-2 sm:gap-3 sm:px-4"
          />
        </div>
      </div>
    </article>
  );
}
