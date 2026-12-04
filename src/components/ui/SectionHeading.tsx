import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Headline without its full stop; the teal dot is added here. */
  title: ReactNode;
  /** Set to false for questions or headings that carry their own punctuation. */
  dot?: boolean;
  description?: ReactNode;
  as?: "h1" | "h2" | "h3";
  size?: "xl" | "lg" | "md";
  tone?: "dark" | "light";
  align?: "left" | "center";
  /** Wide screens: headline on the left, description on the right, sharing a baseline. */
  split?: boolean;
  className?: string;
  id?: string;
}

const sizeClass = {
  xl: "display-xl",
  lg: "display-lg",
  md: "display-md",
} as const;

/** Tight headline ending in a teal dot, with optional supporting copy. */
export function SectionHeading({
  title,
  dot = true,
  description,
  as: Tag = "h2",
  size = "md",
  tone = "dark",
  align = "left",
  split = false,
  className,
  id,
}: SectionHeadingProps) {
  const onDark = tone === "light";

  return (
    <div
      className={cn(
        "flex flex-col",
        align === "center" && "items-center text-center",
        split && "lg:flex-row lg:items-end lg:justify-between lg:gap-12",
        className,
      )}
    >
      <Tag id={id} className={cn(sizeClass[size], onDark ? "text-on-dark" : "text-ink")}>
        {title}
        {dot && <span className="dot">.</span>}
      </Tag>
      {description && (
        <p
          className={cn(
            "lead mt-3 max-w-[36rem]",
            split && "lg:mt-0 lg:max-w-[26rem]",
            onDark ? "text-on-dark/60" : "text-muted",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
