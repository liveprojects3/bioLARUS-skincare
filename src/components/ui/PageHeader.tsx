import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";

interface PageHeaderProps {
  /** Current page name, used in the breadcrumb. */
  crumb: string;
  /** Headline without its full stop; the teal dot is added here. */
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}

/** Breadcrumb, big title and short introduction: the top of every inner page. */
export function PageHeader({ crumb, title, intro, children }: PageHeaderProps) {
  return (
    <Container className="pb-8 pt-6 sm:pb-10 sm:pt-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: crumb }]} />
      <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <h1 className="display-xl">
          {title}
          <span className="dot">.</span>
        </h1>
        {intro && <p className="lead max-w-md text-muted lg:pb-2">{intro}</p>}
      </div>
      {children}
    </Container>
  );
}
