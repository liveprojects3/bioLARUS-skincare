"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const iconButton =
  "relative grid size-11 place-items-center rounded-control transition-colors duration-200 hover:bg-paper";

/** Solid white header: wordmark left, navigation centred, search and bag right. */
export function Header() {
  const pathname = usePathname();
  const { count, openCart } = useCart();

  /*
   * Overlays remember the path they were opened on, so they close by
   * themselves as soon as the route changes. No effect required.
   */
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [searchPath, setSearchPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;
  const searchOpen = searchPath === pathname;
  const onCartPage = pathname === "/cart";

  // "/" or Cmd/Ctrl+K opens search from anywhere on the site.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);
      if (
        ((event.key === "k" || event.key === "K") && (event.metaKey || event.ctrlKey)) ||
        (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey)
      ) {
        event.preventDefault();
        setSearchPath(window.location.pathname);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 bg-canvas">
        <Container className="grid h-[var(--header-h)] grid-cols-[auto_1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
          <Link
            href="/"
            aria-label={`${siteConfig.name}, home`}
            className="flex items-center justify-self-start py-2"
          >
            <Logo eager className="h-[14px] sm:h-[15px] lg:h-[17px]" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {siteConfig.nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex h-9 items-center rounded-control px-4 text-[15px] font-semibold transition-colors duration-200",
                    active ? "bg-paper text-ink" : "text-muted hover:text-ink",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <span aria-hidden className="lg:hidden" />

          <div className="flex items-center justify-self-end">
            <button
              type="button"
              onClick={() => setSearchPath(pathname)}
              aria-label="Search"
              aria-keyshortcuts="/"
              className={iconButton}
            >
              <Search aria-hidden className="size-5" strokeWidth={1.75} />
            </button>

            {onCartPage ? (
              <Link
                href="/cart"
                aria-label={`Shopping bag, ${count} ${count === 1 ? "item" : "items"}`}
                aria-current="page"
                className={iconButton}
              >
                <BagIcon count={count} />
              </Link>
            ) : (
              <button
                type="button"
                onClick={openCart}
                aria-label={`Open shopping bag, ${count} ${count === 1 ? "item" : "items"}`}
                className={iconButton}
              >
                <BagIcon count={count} />
              </button>
            )}

            <button
              type="button"
              onClick={() => setMenuPath(pathname)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className={cn(iconButton, "-mr-2 lg:hidden")}
            >
              <Menu aria-hidden className="size-5" strokeWidth={1.75} />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuPath(null)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchPath(null)} />
    </>
  );
}

function BagIcon({ count }: { count: number }) {
  return (
    <>
      <ShoppingBag aria-hidden className="size-5" strokeWidth={1.75} />
      {count > 0 && (
        <span
          aria-hidden
          className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-control bg-ink px-1 text-[11px] font-semibold leading-none tabular-nums text-canvas"
        >
          {count}
        </span>
      )}
    </>
  );
}
