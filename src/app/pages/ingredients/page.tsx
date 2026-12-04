import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/config/site";
import {
  getIngredientBySlugs,
  ingredientGroups,
  ingredients,
  type IngredientGroup,
} from "@/data/ingredients";
import { getProductsByIngredient } from "@/data/products";

export const metadata: Metadata = {
  title: "Ingredients, Explained",
  description:
    "A plain-language guide to the key ingredients in Biolarus Health formulas: what each one does, and which products contain it.",
  alternates: { canonical: "/pages/ingredients" },
  openGraph: {
    title: `Ingredients, Explained | ${siteConfig.name}`,
    description:
      "Glycerin, hyaluronic acid, ceramides, niacinamide and more: what they do and where to find them.",
    url: "/pages/ingredients",
  },
};

interface GroupSection {
  id: IngredientGroup;
  title: string;
  tagline: string;
  description: string;
  image?: { src: string; alt: string };
  slugs: string[];
}

/** Groups shown on this page: one per ingredient.group, in display order. */
const order: IngredientGroup[] = ["hydration", "barrier", "renewal", "protection"];

const sections: GroupSection[] = order.map((id) => {
  const info = ingredientGroups.find((g) => g.id === id);
  const slugs = ingredients.filter((i) => i.group === id).map((i) => i.slug);
  if (info) {
    return {
      id,
      title: info.title,
      tagline: info.tagline,
      description: info.description,
      image: info.image,
      slugs,
    };
  }
  return {
    id,
    title: "Protection",
    tagline: "Every morning, last step.",
    description:
      "A mineral filter that sits on the skin to help protect it from UV light. The final Daily Veil SPF 50 formula and testing are still being confirmed.",
    slugs,
  };
});

export default function IngredientsPage() {
  const total = ingredients.length;

  return (
    <>
      <PageHeader
        crumb="Ingredients"
        title="Ingredients, explained"
        intro={`${total} key ingredients power our formulas. Here is what each one does, in plain language, and where you will find it.`}
      >
        <nav aria-label="Ingredient groups" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="inline-flex h-10 items-center gap-2 rounded-control border border-line px-4 text-sm font-medium transition-colors hover:border-ink"
                >
                  {section.title}
                  <span className="font-mono text-xs text-muted">{section.slugs.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      {sections.map((section) => {
        const items = getIngredientBySlugs(section.slugs);
        return (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-heading`}
            className="py-[clamp(2.5rem,4.5vw,4.5rem)]"
          >
            <Container>
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-20">
                {/* Sticky intro */}
                <div className="lg:col-span-5">
                  <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
                    <h2 id={`${section.id}-heading`} className="display-lg">
                      {section.title}
                      <span className="dot">.</span>
                    </h2>
                    <p className="display-sm mt-3 text-muted">
                      {section.tagline}
                    </p>
                    <p className="mt-4 max-w-md leading-relaxed text-muted">
                      {section.description}
                    </p>
                    {section.image && (
                      <div className="relative mt-7 aspect-[5/4] overflow-hidden rounded-panel bg-paper sm:aspect-[4/3] lg:aspect-[4/5]">
                        <Image
                          src={section.image.src}
                          alt={section.image.alt}
                          fill
                          sizes="(min-width: 1024px) 38vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Ingredient entries */}
                <ul className="lg:col-span-7">
                  {items.map((ingredient) => {
                    const foundIn = getProductsByIngredient(ingredient.slug);
                    return (
                      <li
                        key={ingredient.slug}
                        id={ingredient.slug}
                        className="scroll-mt-28 border-b hairline py-9 first:pt-0 last:border-b-0 sm:py-11"
                      >
                        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
                          <h3 className="display-md">{ingredient.name}</h3>
                          <p className="meta text-muted">{ingredient.type}</p>
                          {ingredient.provisional && (
                            <span className="meta rounded-control border border-line px-2.5 py-1 text-xs text-muted">
                              Formula being confirmed
                            </span>
                          )}
                        </div>

                        <p className="mt-4 text-lg leading-snug">{ingredient.summary}</p>
                        <p className="mt-3 max-w-[38rem] leading-relaxed text-muted">
                          {ingredient.detail}
                        </p>

                        <div className="mt-7">
                          <p className="meta mb-3 text-muted">Found in</p>
                          <ul className="grid gap-2 sm:grid-cols-2">
                            {foundIn.map((product) => (
                              <li key={product.slug}>
                                <Link
                                  href={`/products/${product.slug}`}
                                  className="flex items-center gap-3 rounded-card border border-line p-2 pr-4 transition-colors duration-200 hover:border-ink"
                                >
                                  <span className="relative block aspect-[4/5] w-11 shrink-0 overflow-hidden rounded-[10px] bg-paper">
                                    <Image
                                      src={product.image.src}
                                      alt=""
                                      fill
                                      sizes="44px"
                                      className="object-cover"
                                    />
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block truncate text-sm font-semibold">
                                      {product.name}
                                    </span>
                                    <span className="block text-[13px] text-muted">
                                      {product.category}
                                    </span>
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Container>
          </section>
        );
      })}

      <Container as="section" className="pb-[var(--card-gap)]">
        <div className="on-dark flex flex-col gap-6 rounded-panel bg-ink p-7 text-on-dark sm:p-10 lg:flex-row lg:items-end lg:justify-between lg:p-16">
          <div>
            <p className="display-md">
              See them in a formula<span className="dot">.</span>
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-on-dark/65">
              Ingredient information is educational and written without medical claims.
              Ingredient lists are provisional; the label on your pack is the final word.
            </p>
          </div>
          <ButtonLink href="/shop" variant="light" size="lg" arrow>
            Shop skincare
          </ButtonLink>
        </div>
      </Container>
    </>
  );
}
