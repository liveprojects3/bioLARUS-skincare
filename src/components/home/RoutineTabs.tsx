"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { Button, ButtonLink } from "@/components/ui/Button";
import { cn, formatPrice } from "@/lib/utils";

export interface RoutineView {
  id: string;
  title: string;
  headline: string;
  description: string;
  image: { src: string; alt: string };
  total: number;
  steps: {
    step: number;
    label: string;
    note: string;
    product: {
      slug: string;
      name: string;
      size: string;
      price: number;
      image: { src: string; alt: string };
    };
  }[];
}

/** Morning / evening routine switcher with an add-the-whole-routine action. */
export function RoutineTabs({ routines }: { routines: RoutineView[] }) {
  const [activeId, setActiveId] = useState(routines[0].id);
  const [justAdded, setJustAdded] = useState<string | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const { add, openCart } = useCart();

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = routines.findIndex((r) => r.id === activeId);
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % routines.length;
    else if (event.key === "ArrowLeft")
      next = (index - 1 + routines.length) % routines.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = routines.length - 1;
    else return;
    event.preventDefault();
    const target = routines[next];
    setActiveId(target.id);
    tabRefs.current[target.id]?.focus();
  }

  function addRoutine(routine: RoutineView) {
    const slugs = Array.from(new Set(routine.steps.map((s) => s.product.slug)));
    slugs.forEach((slug) => add(slug, 1, false));
    setJustAdded(routine.id);
    openCart();
  }

  return (
    <div className="on-dark grid grid-cols-1 gap-cards rounded-panel bg-ink p-3 text-on-dark lg:p-4 lg:grid-cols-2 lg:items-start">
      <div className="min-w-0 lg:sticky lg:top-[calc(var(--header-h)+0.75rem)]">
        <div className="relative aspect-square overflow-hidden rounded-card bg-ink-2">
          {routines.map((routine) => (
            <Image
              key={routine.id}
              src={routine.image.src}
              alt={routine.image.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={cn(
                "object-cover transition-opacity duration-700 ease-out",
                routine.id === activeId ? "opacity-100" : "opacity-0",
              )}
              aria-hidden={routine.id !== activeId}
            />
          ))}
        </div>
      </div>

      <div className="flex min-w-0 flex-col px-3 py-5 sm:px-6 sm:py-7 lg:px-8">
        <div
          role="tablist"
          aria-label="Choose a routine"
          onKeyDown={onKeyDown}
          className="inline-flex self-start rounded-control border border-on-dark/20 p-1"
        >
          {routines.map((routine) => {
            const selected = routine.id === activeId;
            return (
              <button
                key={routine.id}
                ref={(el) => {
                  tabRefs.current[routine.id] = el;
                }}
                role="tab"
                type="button"
                id={`routine-tab-${routine.id}`}
                aria-selected={selected}
                aria-controls={`routine-panel-${routine.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(routine.id)}
                className={cn(
                  "h-10 min-w-28 rounded-control px-5 text-sm font-medium transition-colors duration-300",
                  selected ? "bg-on-dark text-ink" : "text-on-dark/70 hover:text-on-dark",
                )}
              >
                {routine.title}
              </button>
            );
          })}
        </div>

        {routines.map((routine) => (
          <div
            key={routine.id}
            role="tabpanel"
            id={`routine-panel-${routine.id}`}
            aria-labelledby={`routine-tab-${routine.id}`}
            hidden={routine.id !== activeId}
          >
            <h3 className="display-md mt-8">{routine.headline}</h3>
            <p className="mt-3 max-w-[36rem] text-on-dark/65">{routine.description}</p>

            <ol className="mt-6 border-t hairline-light">
              {routine.steps.map((step) => (
                <li key={step.step} className="border-b hairline-light">
                  <Link
                    href={`/products/${step.product.slug}`}
                    className="group/step flex items-center gap-3 py-3.5 sm:gap-5"
                  >
                    <span className="w-6 shrink-0 font-mono text-xs text-teal">0{step.step}</span>
                    <span className="relative block aspect-[4/5] w-12 shrink-0 overflow-hidden rounded-[10px] bg-canvas sm:w-14">
                      <Image
                        src={step.product.image.src}
                        alt=""
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold">
                        {step.product.name}
                      </span>
                      <span className="hidden text-[13px] text-on-dark/60 sm:block">
                        {step.label}. {step.note}
                      </span>
                    </span>
                    <span className="text-sm font-medium tabular-nums">
                      {formatPrice(step.product.price)}
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="hidden size-4 shrink-0 text-on-dark/50 transition-colors group-hover/step:text-teal sm:block"
                      strokeWidth={2}
                    />
                  </Link>
                </li>
              ))}
            </ol>

            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <Button variant="light" size="lg" onClick={() => addRoutine(routine)}>
                Add {routine.title.toLowerCase()} routine · {formatPrice(routine.total)}
              </Button>
              <ButtonLink href="/shop" variant="outline-light" size="lg">
                Shop all
              </ButtonLink>
            </div>
            {justAdded === routine.id && (
              <p className="mt-3 text-sm text-on-dark/70" role="status">
                Routine added to your bag.
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
