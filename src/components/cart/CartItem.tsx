"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { QuantitySelector } from "@/components/products/QuantitySelector";
import type { DetailedCartLine } from "@/lib/cart";
import { cn, formatPrice } from "@/lib/utils";

interface CartItemProps {
  line: DetailedCartLine;
  /** `drawer` is compact; `page` is the roomy layout used on /cart. */
  variant?: "drawer" | "page";
  onNavigate?: () => void;
}

export function CartItem({ line, variant = "drawer", onNavigate }: CartItemProps) {
  const { setQuantity, remove } = useCart();
  const { product, quantity, lineTotal } = line;
  const roomy = variant === "page";

  return (
    <li
      className={cn(
        "flex gap-4 border-b hairline",
        roomy ? "py-6 sm:gap-7 sm:py-8" : "py-5",
      )}
    >
      <Link
        href={`/products/${product.slug}`}
        onClick={onNavigate}
        className={cn(
          "relative block shrink-0 self-start overflow-hidden rounded-card bg-paper",
          roomy ? "w-24 sm:w-36" : "w-20",
        )}
        tabIndex={-1}
        aria-hidden
      >
        <div className="relative aspect-[4/5]">
          <Image
            src={product.image.src}
            alt=""
            fill
            loading={roomy ? "eager" : undefined}
            sizes={roomy ? "(min-width: 640px) 144px, 96px" : "80px"}
            className="object-cover"
          />
        </div>
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3
              className={cn(
                "font-semibold leading-snug",
                roomy ? "text-base sm:text-lg" : "text-base",
              )}
            >
              <Link
                href={`/products/${product.slug}`}
                onClick={onNavigate}
                className="hover:underline hover:underline-offset-4"
              >
                {product.name}
              </Link>
            </h3>
            <p className="mt-1 text-sm text-muted">
              {product.size} · {formatPrice(product.price)}
            </p>
          </div>
          <p className="shrink-0 font-semibold tabular-nums">
            {formatPrice(lineTotal)}
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-4 pt-4">
          <QuantitySelector
            value={quantity}
            onChange={(next) => setQuantity(product.slug, next)}
            label={product.name}
            size="sm"
          />
          <button
            type="button"
            onClick={() => remove(product.slug)}
            className="inline-flex items-center gap-1.5 py-1 text-sm text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
            aria-label={`Remove ${product.name} from bag`}
          >
            <X aria-hidden className="size-3.5" strokeWidth={1.75} />
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}
