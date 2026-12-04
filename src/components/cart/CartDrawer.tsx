"use client";

import { useRef } from "react";
import { X } from "lucide-react";
import { CartItem } from "@/components/cart/CartItem";
import { useCart } from "@/components/cart/CartProvider";
import { ShippingProgress } from "@/components/cart/ShippingProgress";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { useBodyScrollLock, useDialogFocus, useEscapeKey } from "@/lib/hooks";
import { cn, formatMoney } from "@/lib/utils";

/** Slide-in bag that opens whenever something is added. */
export function CartDrawer() {
  const { isOpen, closeCart, lines, count, subtotal, remainingForFreeShipping, qualifiesForFreeShipping } =
    useCart();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useBodyScrollLock(isOpen);
  useEscapeKey(isOpen, closeCart);
  useDialogFocus(isOpen, panelRef, closeRef);

  const empty = lines.length === 0;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[70] transition-[visibility] duration-500",
        isOpen ? "visible" : "invisible",
      )}
      inert={!isOpen}
    >
      <div
        className={cn(
          "absolute inset-0 bg-ink/60 transition-opacity duration-500 ease-out",
          isOpen ? "opacity-100" : "opacity-0",
        )}
        onClick={closeCart}
        aria-hidden
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className={cn(
          "absolute right-0 top-0 flex h-full w-full max-w-[28rem] flex-col border-l hairline bg-canvas",
          "transition-transform duration-500 ease-[var(--ease-out-quint)]",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <header className="flex items-center justify-between border-b hairline px-6 py-5">
          <h2 className="display-sm">
            Your bag <span className="text-base font-medium text-muted">({count})</span>
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={closeCart}
            aria-label="Close bag"
            className="grid size-10 place-items-center rounded-control transition-colors hover:bg-paper"
          >
            <X aria-hidden className="size-5" strokeWidth={1.5} />
          </button>
        </header>

        {empty ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-6 px-6 pb-16">
            <p className="display-sm">
              Your bag is empty<span className="dot">.</span>
            </p>
            <p className="max-w-[20rem] text-muted">
              A cleanser, a serum, a moisturizer and sunscreen make a good start.
            </p>
            <ButtonLink href="/shop" onClick={closeCart} arrow>
              Shop skincare
            </ButtonLink>
          </div>
        ) : (
          <>
            <div className="border-b hairline px-6 py-5">
              <ShippingProgress
                subtotal={subtotal}
                remaining={remainingForFreeShipping}
                qualifies={qualifiesForFreeShipping}
              />
            </div>

            <ul className="flex-1 overflow-y-auto px-6">
              {lines.map((line) => (
                <CartItem
                  key={line.product.slug}
                  line={line}
                  variant="drawer"
                  onNavigate={closeCart}
                />
              ))}
            </ul>

            <footer className="border-t hairline bg-canvas px-6 pb-6 pt-5">
              <div className="flex items-baseline justify-between">
                <span className="font-medium">Subtotal</span>
                <span className="text-lg font-semibold tabular-nums">
                  {formatMoney(subtotal)}
                </span>
              </div>
              <p className="mt-1.5 text-[13px] text-muted">
                Free U.S. shipping over ${siteConfig.shipping.freeThreshold}.
              </p>
              <div className="mt-5 grid gap-3">
                <ButtonLink href="/cart" onClick={closeCart} size="lg" fullWidth arrow>
                  View bag
                </ButtonLink>
                <button
                  type="button"
                  onClick={closeCart}
                  className="py-2 text-sm text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
                >
                  Continue shopping
                </button>
              </div>
            </footer>
          </>
        )}
      </div>
    </div>
  );
}
