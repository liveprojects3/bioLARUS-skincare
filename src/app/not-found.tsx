import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <Container className="py-24 sm:py-32">
      <h1 className="display-xl max-w-[14ch]">
        This page isn&rsquo;t on the shelf<span className="dot">.</span>
      </h1>
      <p className="lead mt-6 max-w-md text-muted">
        It may have moved, or the address has a typo. The products are right where you left them.
      </p>
      <div className="mt-9 flex flex-col gap-2.5 sm:flex-row">
        <ButtonLink href="/shop" size="lg" arrow>
          Shop skincare
        </ButtonLink>
        <ButtonLink href="/" variant="secondary" size="lg">
          Back to home
        </ButtonLink>
      </div>
    </Container>
  );
}
