import Image from "next/image";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface LogoProps {
  /** Set the size with a height or width class; the wordmark is about 10.4:1. */
  className?: string;
  /** Load eagerly. Use for logos that are above the fold. */
  eager?: boolean;
  /** `light` is the white wordmark, for dark backgrounds. */
  variant?: "dark" | "light";
  /** `sizes` hint, raised for the large homepage wordmark. */
  sizes?: string;
}

/**
 * The Biolarus Health wordmark (vector, drawn at 1280 x 123, trimmed), so it stays
 * sharp at any size. public/images/brand/biolarus-health-logo.svg is the dark
 * version and biolarus-health-logo-light.svg the white one.
 */
export function Logo({ className, eager, variant = "dark", sizes = "240px" }: LogoProps) {
  return (
    <Image
      src={
        variant === "light"
          ? "/images/brand/biolarus-health-logo-light.svg"
          : "/images/brand/biolarus-health-logo.svg"
      }
      alt={siteConfig.name}
      width={1280}
      height={123}
      sizes={sizes}
      loading={eager ? "eager" : undefined}
      className={cn("h-4 w-auto select-none", className)}
    />
  );
}
