import { ProductCard } from "@/components/products/ProductCard";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

interface ProductGridProps {
  products: Product[];
  /** Number of leading cards to load eagerly (above the fold). */
  priorityCount?: number;
  className?: string;
}

/** Two columns on phones, four from the `lg` breakpoint. */
export function ProductGrid({ products, priorityCount = 0, className }: ProductGridProps) {
  return (
    <div className={cn("grid grid-cols-2 gap-3 sm:gap-cards lg:grid-cols-4", className)}>
      {products.map((product, i) => (
        <ProductCard key={product.id} product={product} eager={i < priorityCount} />
      ))}
    </div>
  );
}
