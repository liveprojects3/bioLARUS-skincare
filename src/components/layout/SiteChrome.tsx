"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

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
 * Renders only the main content (no header or footer) on hosted checkout routes (/pay, /return),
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
      <main id="main" className="flex-1">
        {children}
      </main>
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
