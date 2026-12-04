"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { AddToBagPill } from "@/components/products/AddToBagPill";
import { QuantitySelector } from "@/components/products/QuantitySelector";
import { Button } from "@/components/ui/Button";
import type { Product } from "@/data/products";
import { cn, formatPrice } from "@/lib/utils";

/**
 * Quantity + add to bag. Once the main button scrolls out of view, a floating
 * buy bar slides up so the primary action stays in reach.
 */
export function ProductPurchase({ product }: { product: Product }) {
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [pastButton, setPastButton] = useState(false);
  const [footerInView, setFooterInView] = useState(false);
  // Hide the bar once the footer is on screen so it never covers it.
  const barVisible = pastButton && !footerInView;
  const anchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const anchor = anchorRef.current;
    if (!anchor) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Show the bar only after the button has scrolled above the viewport.
        setPastButton(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 },
    );
    observer.observe(anchor);

    const footer = document.querySelector("footer");
    const footerObserver = footer
      ? new IntersectionObserver(([entry]) => setFooterInView(entry.isIntersecting), { threshold: 0 })
      : null;
    if (footer) footerObserver?.observe(footer);

    return () => {
      observer.disconnect();
      footerObserver?.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={anchorRef} className="flex items-center gap-2.5">
        <QuantitySelector value={quantity} onChange={setQuantity} label={product.name} />
        <AddToBagPill
          slug={product.slug}
          name={product.name}
          price={product.price}
          quantity={quantity}
          className="h-[3.25rem] flex-1 text-[15px]"
        />
      </div>

      <div
        aria-hidden={!barVisible}
        inert={!barVisible}
        className={cn(
          "fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto max-w-xl rounded-[22px] border border-line bg-canvas p-2 transition-[transform,visibility] duration-500 ease-[var(--ease-out-quint)]",
          barVisible ? "visible translate-y-0" : "invisible translate-y-[160%]",
        )}
      >
        <div className="flex items-center gap-3">
          <span className="relative block aspect-square w-12 shrink-0 overflow-hidden rounded-[14px] bg-paper">
            <Image src={product.image.src} alt="" fill sizes="48px" className="object-cover" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{product.name}</p>
            <p className="text-[13px] text-muted">
              {formatPrice(product.price)} · {product.size}
            </p>
          </div>
          <Button onClick={() => add(product.slug, 1)}>Add to bag</Button>
        </div>
      </div>
    </>
  );
}
