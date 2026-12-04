import { RoutineTabs, type RoutineView } from "@/components/home/RoutineTabs";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProductBySlug } from "@/data/products";
import { routines } from "@/data/routines";

/** Resolves routine steps into product data on the server, then hands off to the tabs. */
export function RoutineSection() {
  const views: RoutineView[] = routines.map((routine) => {
    const steps = routine.steps.flatMap((step) => {
      const product = getProductBySlug(step.productSlug);
      if (!product) return [];
      return [
        {
          step: step.step,
          label: step.label,
          note: step.note,
          product: {
            slug: product.slug,
            name: product.name,
            size: product.size,
            price: product.price,
            image: product.image,
          },
        },
      ];
    });

    // Total counts each unique product once, matching "add routine to bag".
    const unique = new Map(steps.map((s) => [s.product.slug, s.product.price]));
    const total = Array.from(unique.values()).reduce((sum, price) => sum + price, 0);

    return {
      id: routine.id,
      title: routine.title,
      headline: routine.headline,
      description: routine.description,
      image: routine.image,
      total,
      steps,
    };
  });

  return (
    <section id="routine" aria-labelledby="routine-heading" className="section-y">
      <Container>
        <SectionHeading
          id="routine-heading"
          title="Morning and evening, in order"
          description="Choose a routine, see what is in it, and add the whole thing to your bag at once."
          split
          className="mb-8"
        />
        <RoutineTabs routines={views} />
      </Container>
    </section>
  );
}
