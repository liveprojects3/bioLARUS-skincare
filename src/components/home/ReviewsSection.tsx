import Link from "next/link";
import { Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProductBySlug } from "@/data/products";
import { reviews } from "@/data/reviews";

function Stars({ rating }: { rating: number }) {
  return (
    <span role="img" aria-label={`${rating} out of 5 stars`} className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden
          className={i < rating ? "size-4 fill-ink text-ink" : "size-4 text-ink/25"}
          strokeWidth={1.5}
        />
      ))}
    </span>
  );
}

/** Real customer reviews from src/data/reviews.ts. Renders nothing while there are none. */
export function ReviewsSection() {
  if (reviews.length === 0) return null;

  return (
    <section aria-labelledby="reviews-heading" className="section-y">
      <Container>
        <SectionHeading
          id="reviews-heading"
          title="From customers"
          className="mb-8"
        />
        <ul className="grid gap-cards md:grid-cols-3">
          {reviews.map((review) => {
            const product = getProductBySlug(review.productSlug);
            return (
              <li key={review.id} className="flex flex-col justify-between rounded-panel bg-paper p-7">
                <div>
                  <Stars rating={review.rating} />
                  <h3 className="display-sm mt-5">{review.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{review.body}</p>
                </div>
                <p className="mt-6 text-sm text-muted">
                  {review.author}
                  {product && (
                    <>
                      {" · "}
                      <Link
                        href={`/products/${product.slug}`}
                        className="text-ink underline underline-offset-4"
                      >
                        {product.name}
                      </Link>
                    </>
                  )}
                </p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
