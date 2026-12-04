import { Container } from "@/components/ui/Container";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getIngredientBySlugs, ingredientGroups, type IngredientGroup } from "@/data/ingredients";

const cards: Partial<Record<IngredientGroup, { first: string; second: string; href: string }>> = {
  hydration: { first: "Add water.", second: "Keep it there.", href: "/shop?category=serums" },
  barrier: { first: "Support", second: "the barrier.", href: "/shop?category=moisturizers" },
  renewal: { first: "Refine,", second: "night by night.", href: "/shop?category=treatments" },
};

/** Three dark cards, one for each job the ingredients do. */
export function FeatureCards() {
  return (
    <Container as="section" aria-label="What our formulas do" className="pt-cards">
      <ul className="grid gap-cards md:grid-cols-3">
        {ingredientGroups.map((group) => {
          const copy = cards[group.id];
          if (!copy) return null;
          const names = getIngredientBySlugs(group.ingredientSlugs)
            .map((i) => i.name)
            .join(" · ");
          return (
            <li key={group.id} className="reveal">
              <Link
                href={copy.href}
                className="group/feature on-dark flex h-full flex-col overflow-hidden rounded-panel bg-ink p-3 text-on-dark"
              >
                <div className="px-4 pb-7 pt-5 sm:px-5 lg:pt-6">
                  <h2 className="display-sm">
                    {copy.first} <span className="accent">{copy.second}</span>
                  </h2>
                  <p className="mt-3 text-[13px] text-on-dark/60">{names}</p>
                </div>
                <div className="relative mt-auto aspect-[5/4] overflow-hidden rounded-card">
                  <Image
                    src={group.image.src}
                    alt={group.image.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-quint)] group-hover/feature:scale-[1.04]"
                  />
                  <span className="absolute bottom-3 left-3 inline-flex h-11 items-center gap-3 rounded-control bg-canvas pl-1.5 pr-4 text-[13px] font-medium text-ink">
                    <span className="grid size-8 place-items-center rounded-full bg-ink text-canvas">
                      <ArrowRight aria-hidden className="size-4" strokeWidth={2} />
                    </span>
                    View products
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </Container>
  );
}
