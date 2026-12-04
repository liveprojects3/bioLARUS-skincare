"use client";

import { Fragment } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { RangeFeature } from "@/components/products/RangeFeature";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getAllProducts, shopFilters, type ProductFilter } from "@/data/products";
import {
  filterProducts,
  searchProducts,
  sortOptions,
  sortProducts,
  type SortKey,
} from "@/lib/search";
import { cn } from "@/lib/utils";

export type ShopCategory = "all" | ProductFilter;

interface ShopViewProps {
  category: ShopCategory;
  sort: SortKey;
  query: string;
}

/**
 * Keep the URL in sync with the controls without a server round trip.
 * Next.js integrates native history updates with useSearchParams().
 */
function updateUrl(patch: Record<string, string | null>) {
  const url = new URL(window.location.href);
  for (const [key, value] of Object.entries(patch)) {
    if (value === null || value === "") url.searchParams.delete(key);
    else url.searchParams.set(key, value);
  }
  window.history.replaceState(null, "", `${url.pathname}${url.search}`);
}

export function ShopView({ category, sort, query }: ShopViewProps) {
  const all = getAllProducts();
  const searched = query ? searchProducts(query) : all;
  const filtered = filterProducts(searched, category);
  const visible = sortProducts(filtered, sort);

  const showTile = category === "all" && !query && visible.length > 4;

  return (
    <>
      {/* Toolbar: category pills, search and sort */}
      <div className="sticky top-[var(--header-h)] z-30 bg-canvas">
        <Container className="flex flex-col gap-2.5 py-3 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div
            role="group"
            aria-label="Filter by category"
            className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0"
          >
            {shopFilters.map((filter) => {
              const count = filterProducts(searched, filter.id).length;
              const active = filter.id === category;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateUrl({ category: filter.id === "all" ? null : filter.id })}
                  className={cn(
                    "inline-flex h-10 shrink-0 items-center gap-2 rounded-control border px-4 text-[13px] font-medium transition-colors duration-200",
                    active ? "border-ink bg-ink text-canvas" : "border-line hover:border-ink",
                  )}
                >
                  {filter.label}
                  <span className={cn("font-mono text-xs", active ? "text-canvas/60" : "text-muted")}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative min-w-0 flex-1 lg:w-60 lg:flex-none">
              <label htmlFor="shop-search" className="sr-only">
                Search the shop
              </label>
              <Search
                aria-hidden
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
                strokeWidth={1.75}
              />
              <input
                id="shop-search"
                type="text"
                value={query}
                maxLength={80}
                onChange={(e) => updateUrl({ q: e.target.value })}
                placeholder="Search"
                autoComplete="off"
                className="h-10 w-full rounded-control border border-line bg-canvas pl-10 pr-9 text-sm placeholder:text-muted focus:border-ink focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => updateUrl({ q: null })}
                  aria-label="Clear search"
                  className="absolute right-1 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-control hover:bg-paper"
                >
                  <X aria-hidden className="size-3.5" strokeWidth={2} />
                </button>
              )}
            </div>
            <div className="relative">
              <label htmlFor="shop-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="shop-sort"
                value={sort}
                onChange={(e) =>
                  updateUrl({ sort: e.target.value === "featured" ? null : e.target.value })
                }
                className="h-10 appearance-none rounded-control border border-line bg-canvas pl-4 pr-9 text-[13px] font-medium transition-colors hover:border-ink"
              >
                {sortOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden
                className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2"
                strokeWidth={1.75}
              />
            </div>
          </div>
        </Container>
      </div>

      <Container className="pb-[clamp(4rem,8vw,7rem)] pt-6">
        <p className="meta mb-4 text-muted" aria-live="polite">
          {visible.length} {visible.length === 1 ? "product" : "products"}
          {query && <> for &ldquo;{query}&rdquo;</>}
        </p>

        {visible.length === 0 ? (
          <div className="max-w-xl py-14">
            <p className="display-md">
              Nothing matches that yet<span className="dot">.</span>
            </p>
            <p className="lead mt-4 text-muted">
              Try a different category or search term, or see the whole range.
            </p>
            <Button className="mt-7" onClick={() => updateUrl({ q: null, category: null, sort: null })}>
              Clear all filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-cards lg:grid-cols-4">
            {visible.map((product, i) => (
              <Fragment key={product.id}>
                <ProductCard product={product} eager={i < 4} />
                {showTile && i === 3 && <RoutineTile />}
              </Fragment>
            ))}
          </div>
        )}
      </Container>
    </>
  );
}

/** Full-row banner after the first row on large screens. */
function RoutineTile() {
  return (
    <RangeFeature className="col-span-full hidden lg:grid">
      <p className="display-md">
        Not sure where to begin? <span className="accent">Start with the routine</span>
        <span className="dot">.</span>
      </p>
      <ButtonLink href="/#routine" size="lg" arrow>
        See the routines
      </ButtonLink>
    </RangeFeature>
  );
}
