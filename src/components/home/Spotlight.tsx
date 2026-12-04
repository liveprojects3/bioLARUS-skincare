import { Container } from "@/components/ui/Container";
import Image from "next/image";
import { AddToBagPill } from "@/components/products/AddToBagPill";
import { ButtonLink } from "@/components/ui/Button";
import { getProductBySlug } from "@/data/products";

/** Dark spotlight on one formula, with its key facts. */
export function Spotlight() {
  const product = getProductBySlug("cloudburst-hydrating-serum");
  if (!product) return null;

  const stats = [
    { value: product.size, label: "Dropper bottle" },
    { value: String(product.keyIngredients.length), label: "Key ingredients" },
    { value: "AM + PM", label: "When to use" },
  ];

  return (
    <Container as="section" aria-labelledby="spotlight-heading" className="pt-cards">
      <div className="on-dark grid overflow-hidden rounded-panel bg-ink text-on-dark lg:grid-cols-2">
        <div className="relative aspect-square lg:aspect-auto lg:min-h-[36rem]">
          <Image
            src="/images/brand/daily-ritual.webp"
            alt="Cloudburst Hydrating Serum on a glass shelf by a window, with a smooth stone."
            fill
            sizes="(min-width: 1024px) 90vw, 175vw"
            className="object-cover object-[66%_50%]"
          />
        </div>

        <div className="reveal flex flex-col justify-center p-6 sm:p-10 lg:p-16">
          <h2 id="spotlight-heading" className="display-lg">
            Cloudburst. <span className="accent">
              <span className="whitespace-nowrap">Water-light</span> hydration
            </span>
            <span className="dot">.</span>
          </h2>
          <p className="lead mt-5 max-w-md text-on-dark/65">{product.description[0]}</p>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t pt-6 hairline-light">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end">
                <dt className="meta mt-1 text-xs text-on-dark/55">{stat.label}</dt>
                <dd className="text-xl font-semibold tracking-[-0.012em] sm:text-2xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <AddToBagPill
              slug={product.slug}
              name={product.name}
              price={product.price}
              tone="light"
              className="h-[3.25rem] px-6"
            />
            <ButtonLink href={`/products/${product.slug}`} variant="outline-light" size="lg">
              View product
            </ButtonLink>
          </div>
        </div>
      </div>
    </Container>
  );
}
