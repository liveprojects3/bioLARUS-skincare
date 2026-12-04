import { siteConfig } from "@/config/site";

/** Slim dark message bar above the header. */
export function AnnouncementBar() {
  const { message, detail } = siteConfig.announcement;
  return (
    <div className="bg-ink text-on-dark">
      <p className="meta flex h-8 items-center justify-center gap-3 px-4 text-xs whitespace-nowrap">
        <span>{message}</span>
        <span aria-hidden className="hidden size-1 rounded-full bg-teal sm:block" />
        <span className="hidden text-on-dark/65 sm:block">{detail}</span>
      </p>
    </div>
  );
}
