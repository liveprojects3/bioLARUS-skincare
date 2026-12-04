"use client";

import { useMemo, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { getFeaturedProducts, type Product } from "@/data/products";
import { useBodyScrollLock, useDialogFocus, useEscapeKey } from "@/lib/hooks";
import { popularSearches, searchProducts } from "@/lib/search";
import { cn, formatPrice } from "@/lib/utils";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

function ResultRow({ product, onClose }: { product: Product; onClose: () => void }) {
  return (
    <li>
      <Link
        href={`/products/${product.slug}`}
        onClick={onClose}
        className="flex items-center gap-4 rounded-card border border-line p-2.5 transition-colors duration-200 hover:border-ink"
      >
        <span className="relative block aspect-[4/5] w-16 shrink-0 overflow-hidden rounded-[10px] bg-paper">
          <Image src={product.image.src} alt="" fill sizes="64px" className="object-cover" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold">
            {product.name}
          </span>
          <span className="meta mt-0.5 block text-muted">{product.category}</span>
          <span className="block text-sm text-muted">
            {product.size} · {formatPrice(product.price)}
          </span>
        </span>
      </Link>
    </li>
  );
}

/** Full-width search drawer with live, client-side results. */
export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useBodyScrollLock(open);
  useEscapeKey(open, onClose);
  useDialogFocus(open, panelRef, inputRef);

  // Mount the results (and their images) only once the drawer has been opened,
  // so a closed search never downloads product thumbnails.
  const [everOpened, setEverOpened] = useState(false);
  if (open && !everOpened) setEverOpened(true);

  const trimmed = query.trim();
  const results = useMemo(() => searchProducts(trimmed), [trimmed]);
  const suggestions = useMemo(() => getFeaturedProducts(4), []);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!trimmed) return;
    router.push(`/shop?q=${encodeURIComponent(trimmed)}`);
    onClose();
  }

  return (
    <div
      className={cn(
        "fixed inset-0 z-[80] transition-[visibility] duration-500",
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
        aria-label="Search"
        className={cn(
          "absolute inset-x-0 top-0 max-h-[92svh] overflow-y-auto rounded-b-panel bg-canvas",
          "transition-transform duration-500 ease-[var(--ease-out-quint)]",
          open ? "translate-y-0" : "-translate-y-full",
        )}
      >
        <Container>
          <form
            role="search"
            onSubmit={handleSubmit}
            className="flex h-[var(--header-h)] items-center gap-3 border-b hairline"
          >
            <Search aria-hidden className="size-5 shrink-0 text-muted" strokeWidth={1.75} />
            <label htmlFor="site-search" className="sr-only">
              Search skincare
            </label>
            <input
              ref={inputRef}
              id="site-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products or ingredients"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              className="min-w-0 flex-1 bg-transparent text-lg font-medium placeholder:text-muted-2 focus:outline-none sm:text-2xl"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="-mr-2 grid size-11 shrink-0 place-items-center rounded-control transition-colors hover:bg-paper"
            >
              <X aria-hidden className="size-5" strokeWidth={1.75} />
            </button>
          </form>

          <div className="py-7">
            {everOpened &&
              (trimmed === "" ? (
                <>
                  <p className="meta mb-3 text-muted">Popular searches</p>
                  <ul className="flex flex-wrap gap-2">
                    {popularSearches.map((term) => (
                      <li key={term}>
                        <button
                          type="button"
                          onClick={() => {
                            setQuery(term);
                            inputRef.current?.focus();
                          }}
                          className="h-10 rounded-control border border-line px-4 text-sm font-medium transition-colors hover:border-ink"
                        >
                          {term}
                        </button>
                      </li>
                    ))}
                  </ul>
                  <p className="meta mb-3 mt-8 text-muted">Start here</p>
                  <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                    {suggestions.map((product) => (
                      <ResultRow key={product.id} product={product} onClose={onClose} />
                    ))}
                  </ul>
                </>
              ) : results.length > 0 ? (
                <>
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <p className="meta text-muted" aria-live="polite">
                      {results.length} {results.length === 1 ? "result" : "results"} for &ldquo;
                      {trimmed}&rdquo;
                    </p>
                    <Link
                      href={`/shop?q=${encodeURIComponent(trimmed)}`}
                      onClick={onClose}
                      className="text-sm font-medium underline underline-offset-4"
                    >
                      View all in shop
                    </Link>
                  </div>
                  <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {results.map((product) => (
                      <ResultRow key={product.id} product={product} onClose={onClose} />
                    ))}
                  </ul>
                </>
              ) : (
                <div className="max-w-xl py-4" aria-live="polite">
                  <p className="display-sm">No results for &ldquo;{trimmed}&rdquo;.</p>
                  <p className="mt-3 text-muted">
                    Try a product type, such as serum or sunscreen, or an ingredient like
                    niacinamide.
                  </p>
                  <Link
                    href="/shop"
                    onClick={onClose}
                    className="mt-5 inline-block text-sm font-medium underline underline-offset-4"
                  >
                    Browse all skincare
                  </Link>
                </div>
              ))}
          </div>
        </Container>
      </div>
    </div>
  );
}
