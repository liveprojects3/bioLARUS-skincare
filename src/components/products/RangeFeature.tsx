import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The whole range in one photograph, with the words beside it. The picture keeps close
 * to its own shape, so all five packs stay in frame.
 */
export function RangeFeature({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("grid overflow-hidden rounded-panel bg-paper lg:grid-cols-12", className)}>
      <div className="relative aspect-[2400/1340] lg:order-2 lg:col-span-7 lg:aspect-auto xl:col-span-8 lg:min-h-[32rem] xl:min-h-[36rem]">
        <Image
          src="/images/brand/home-hero-desktop.webp"
          alt="The Biolarus Health range on a stone ledge in soft window light."
          fill
          sizes="(min-width: 1024px) max(70vw, 1100px), 100vw"
          className="object-cover lg:object-[90%_50%]"
        />
      </div>
      <div className="flex flex-col items-start justify-center gap-7 p-6 sm:p-10 lg:order-1 lg:col-span-5 lg:p-12 xl:col-span-4">
        {children}
      </div>
    </div>
  );
}
