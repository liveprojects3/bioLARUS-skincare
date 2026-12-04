import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  /** Id of the item that starts open. */
  defaultOpen?: string;
  /** Items sharing a name open one at a time (native exclusive accordion). */
  name?: string;
  className?: string;
}

/**
 * Native <details> accordion: accessible, keyboard friendly and fully
 * server-rendered. No client JavaScript required.
 */
export function Accordion({ items, defaultOpen, name, className }: AccordionProps) {
  return (
    <div className={cn("flex flex-col gap-2.5", className)}>
      {items.map((item) => (
        <details
          key={item.id}
          name={name}
          open={item.id === defaultOpen}
          className="accordion group rounded-card border border-line bg-canvas px-5"
        >
          <summary className="flex cursor-pointer items-center justify-between gap-6 py-4 text-[15px] font-medium">
            {item.title}
            <ChevronDown
              aria-hidden
              className="size-4 shrink-0 text-muted transition-transform duration-300 group-open:rotate-180"
              strokeWidth={2}
            />
          </summary>
          <div className="pb-5 text-[15px] leading-[1.7] text-muted">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
