import { Container } from "@/components/ui/Container";

/** Shell shown while a product page's URL data resolves. Matches the real layout. */
export function ProductSkeleton() {
  return (
    <Container className="pb-12 pt-6" aria-busy="true">
      <div className="h-5 w-56 rounded-control bg-paper" />
      <div className="mt-5 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="aspect-[4/5] rounded-panel bg-paper lg:col-span-6" />
        <div className="space-y-5 lg:col-span-6">
          <div className="h-3 w-24 rounded-control bg-surface" />
          <div className="h-14 w-4/5 rounded-card bg-surface" />
          <div className="h-6 w-32 rounded-control bg-paper" />
          <div className="h-20 w-full rounded-card bg-paper" />
          <div className="h-[3.25rem] w-full rounded-control bg-surface" />
        </div>
      </div>
    </Container>
  );
}
