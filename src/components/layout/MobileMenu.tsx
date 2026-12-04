"use client";

import { useRef } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/config/site";
import { useBodyScrollLock, useDialogFocus, useEscapeKey } from "@/lib/hooks";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

/** Slide-in navigation for small screens. */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useBodyScrollLock(open);
  useEscapeKey(open, onClose);
  useDialogFocus(open, panelRef, closeRef);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[70] transition-[visibility] duration-500 lg:hidden",
        open ? "visible" : "invisible",
      )}
      inert={!open}
    >
      <div
        className={cn(
          "absolute inset-0 bg-ink/60 transition-opacity duration-500 ease-out",
          open ? "opacity-100" : "opacity-0",
        )}
        onClick={onClose}
        aria-hidden
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={cn(
          "absolute right-0 top-0 flex h-full w-[min(24rem,92vw)] flex-col overflow-y-auto bg-canvas",
          "transition-transform duration-500 ease-[var(--ease-out-quint)]",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between border-b hairline px-5">
          <Link href="/" onClick={onClose} aria-label={`${siteConfig.name}, home`} className="py-2">
            <Logo className="h-[15px]" />
          </Link>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="-mr-2 grid size-11 place-items-center rounded-control transition-colors hover:bg-paper"
          >
            <X aria-hidden className="size-5" strokeWidth={1.75} />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex flex-1 flex-col px-5 pb-8 pt-6">
          <ul>
            {siteConfig.nav.map((item, i) => (
              <li
                key={item.href}
                className={cn(
                  "border-b hairline transition-all duration-700 ease-[var(--ease-out-quint)]",
                  open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
                )}
                style={{ transitionDelay: open ? `${100 + i * 50}ms` : "0ms" }}
              >
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="block py-3.5 text-[1.75rem] font-semibold tracking-[-0.02em]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <p className="meta mb-3 mt-8 text-muted">Shop by category</p>
          <ul className="flex flex-wrap gap-2">
            {siteConfig.shopLinks.slice(1).map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="inline-flex h-10 items-center rounded-control border border-line px-4 text-sm font-medium"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <ul className="mt-auto pt-10">
            {[...siteConfig.supportLinks.slice(1), ...siteConfig.legalLinks].map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={onClose} className="block py-1.5 text-sm text-muted">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
