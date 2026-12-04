"use client";

import { useCart } from "@/components/cart/CartProvider";
import { cn, formatPrice } from "@/lib/utils";

interface AddToBagPillProps {
  slug: string;
  name: string;
  price: number;
  quantity?: number;
  tone?: "dark" | "light";
  className?: string;
}

/** The dark "Add to bag | $24" pill used on cards, showcases and quick buy. */
export function AddToBagPill({
  slug,
  name,
  price,
  quantity = 1,
  tone = "dark",
  className,
}: AddToBagPillProps) {
  const { add } = useCart();
  const total = formatPrice(price * quantity);

  return (
    <button
      type="button"
      onClick={() => add(slug, quantity)}
      aria-label={`Add ${name} to bag, ${total}`}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-3 whitespace-nowrap rounded-control px-4 text-[13px] font-medium transition-colors duration-300",
        tone === "dark"
          ? "bg-ink text-canvas hover:bg-ink-2/85"
          : "bg-on-dark text-ink hover:bg-canvas",
        className,
      )}
    >
      <span>Add to bag</span>
      <span aria-hidden className="h-3.5 w-px bg-current opacity-30" />
      <span className="tabular-nums">{total}</span>
    </button>
  );
}
