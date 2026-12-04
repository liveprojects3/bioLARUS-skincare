import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

export interface InfoSection {
  heading: string;
  body: ReactNode[];
}

interface InfoPageProps {
  crumb: string;
  title: ReactNode;
  intro: string;
  sections: InfoSection[];
  /** e.g. "Last updated December 2026". */
  updated?: string;
  children?: ReactNode;
}

/** Calm, readable long-form layout for policy and support pages. */
export function InfoPage({ crumb, title, intro, sections, updated, children }: InfoPageProps) {
  return (
    <>
      <PageHeader crumb={crumb} title={title} intro={intro} />
      <Container className="pb-[clamp(4rem,8vw,7rem)]">
        {updated && <p className="meta text-muted">{updated}</p>}
        <div className="mt-2">
          {sections.map((section) => (
            <section
              key={section.heading}
              className="grid gap-4 py-7 lg:grid-cols-12 lg:gap-8 lg:py-9"
            >
              <div className="lg:col-span-4">
                <h2 className="display-sm">{section.heading}</h2>
              </div>
              <div className="space-y-4 leading-[1.75] text-muted lg:col-span-7 lg:col-start-6">
                {section.body.map((paragraph, j) => (
                  <p key={j}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
        {children}
      </Container>
    </>
  );
}
