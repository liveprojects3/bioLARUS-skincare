"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Lock } from "lucide-react";
import { Container } from "@/components/ui/Container";

const CHECKOUT_ROUTES = new Set(["/pay", "/return"]);

interface SiteChromeProps {
  announcement: ReactNode;
  header: ReactNode;
  footer: ReactNode;
  tabBar: ReactNode;
  cartDrawer: ReactNode;
  children: ReactNode;
}

/**
 * Renders only a minimal bioLARUS logo header on hosted checkout routes (/pay, /return),
 * and the full storefront chrome everywhere else.
 */
export function SiteChrome({
  announcement,
  header,
  footer,
  tabBar,
  cartDrawer,
  children,
}: SiteChromeProps) {
  const pathname = usePathname();

  if (CHECKOUT_ROUTES.has(pathname)) {
    return (
      <>
        <header className="sticky top-0 z-50 bg-canvas">
          <Container className="flex h-[var(--header-h)] items-center justify-between">
            <Image
              src="/images/brand/biolarus-logo.png"
              alt="bioLARUS"
              width={554}
              height={169}
              priority
              unoptimized
              className="h-6 w-auto select-none sm:h-7"
            />
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-muted select-none">
              <Lock aria-hidden className="size-4" strokeWidth={2} />
              Secure checkout
            </span>
          </Container>
        </header>
        <main id="main" className="flex-1">
          {children}
        </main>
      </>
    );
  }

  return (
    <>
      {announcement}
      {header}
      <main id="main" className="flex-1">
        {children}
      </main>
      {footer}
      {tabBar}
      {cartDrawer}
    </>
  );
}
