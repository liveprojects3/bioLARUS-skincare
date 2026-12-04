"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircleHelp, FlaskConical, House, LayoutGrid, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { cn } from "@/lib/utils";

const tabs = [
  { label: "Home", href: "/", icon: House },
  { label: "Shop", href: "/shop", icon: LayoutGrid },
  { label: "Ingredients", href: "/pages/ingredients", icon: FlaskConical },
  { label: "FAQ", href: "/pages/faq", icon: CircleHelp },
  { label: "Bag", href: "/cart", icon: ShoppingBag },
];

/**
 * Floating dark tab bar on phones. It stays out of the way on product pages
 * (which have their own buy bar) and on the payment pages.
 */
export function TabBar() {
  const pathname = usePathname();
  const { count } = useCart();

  if (pathname.startsWith("/products/") || pathname === "/pay" || pathname === "/return") {
    return null;
  }

  return (
    <nav
      aria-label="Quick links"
      className="on-dark fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto max-w-md rounded-[22px] border border-on-dark/10 bg-ink/95 p-1.5 text-on-dark backdrop-blur lg:hidden"
    >
      <ul className="grid grid-cols-5">
        {tabs.map(({ label, href, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex flex-col items-center gap-1 rounded-[17px] py-2 text-xs font-medium",
                  active ? "bg-on-dark/10 text-on-dark" : "text-on-dark/60",
                )}
              >
                <Icon aria-hidden className={cn("size-[18px]", active && "text-teal")} strokeWidth={1.75} />
                {label}
                {href === "/cart" && count > 0 && (
                  <span className="absolute right-[calc(50%-1.25rem)] top-1 grid h-4 min-w-4 place-items-center rounded-full bg-teal px-1 text-[11px] font-bold leading-none text-ink">
                    {count}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
