import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/Button";
import { getIngredientBySlugs } from "@/data/ingredients";
import { getProductBySlug } from "@/data/products";

const steps = [
  { title: "Find the job", text: "Start with what the product is for: cleanse, hydrate, treat or protect." },
  { title: "Meet the leads", text: "Read the key ingredients and what each one is there to do." },
  { title: "Check the full list", text: "Scan everything else, especially if you know your sensitivities." },
  { title: "Confirm on your pack", text: "The label in your hand is the final word. Read it before first use." },
];

/** Dark walkthrough beside an example ingredient card. */
export function ReadTheLabel() {
  const product = getProductBySlug("barrier-repair-moisturizer");
  if (!product) return null;
  const key = getIngredientBySlugs(product.keyIngredients)
    .map((i) => i.name)
    .join(", ");

  const rows = [
    ["Category", product.category],
    ["Size", product.size],
    ["When", product.usage],
    ["Skin types", product.skinTypes.join(", ")],
    ["Key ingredients", key],
  ];

  return (
    <Container as="section" aria-labelledby="label-heading">
      <div className="on-dark grid gap-10 overflow-hidden rounded-panel bg-ink p-6 text-on-dark sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-16">
        <div className="reveal">
          <h2 id="label-heading" className="display-lg">
            Read the label<span className="dot">.</span>
          </h2>
          <p className="lead mt-4 max-w-md text-on-dark/65">
            Four quick checks before anything new goes on your face.
          </p>
          <ol className="mt-8 border-t hairline-light">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="grid grid-cols-[2.5rem_1fr] gap-3 border-b py-4 hairline-light"
              >
                <span className="font-mono text-xs leading-6 text-teal">0{i + 1}</span>
                <span>
                  <span className="block font-semibold">{step.title}</span>
                  <span className="block text-sm text-on-dark/60">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <TextLink href="/pages/ingredients" tone="light" className="mt-6">
            Open the ingredient guide
          </TextLink>
        </div>

        <div className="reveal self-center rounded-panel bg-canvas p-6 text-ink sm:p-8">
          <h3 className="display-sm">{product.name}</h3>
          <dl className="mt-5 border-t border-ink">
            {rows.map(([term, value]) => (
              <div
                key={term}
                className="flex items-baseline justify-between gap-5 border-b py-2.5 hairline"
              >
                <dt className="meta shrink-0 text-muted">{term}</dt>
                <dd className="text-right text-sm font-medium">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-[13px] leading-[1.8] text-muted">
            <span className="font-semibold text-ink">Full list: </span>
            {product.fullIngredients.join(", ")}.
          </p>
          <p className="mt-3 text-[12.5px] leading-relaxed text-muted">{product.ingredientsNote}</p>
          <TextLink href={`/products/${product.slug}`} className="mt-4">
            Open the product page
          </TextLink>
        </div>
      </div>
    </Container>
  );
}
