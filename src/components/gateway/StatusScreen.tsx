import { AutoRedirect } from "@/components/gateway/AutoRedirect";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface Action {
  label: string;
  href: string;
}

interface StatusScreenProps {
  tone: "success" | "processing" | "danger" | "neutral";
  title: string;
  message: string;
  details?: { label: string; value: string }[];
  primary?: Action;
  secondary?: Action;
  autoRedirect?: { url: string; seconds: number; storeName: string };
}

const tones = {
  success: "bg-teal text-ink",
  processing: "bg-paper text-ink",
  danger: "bg-canvas text-ink border border-ink",
  neutral: "bg-paper text-ink",
} as const;

/** One calm screen for every state of a payment: confirmed, processing, failed, or unknown. */
export function StatusScreen({ tone, title, message, details, primary, secondary, autoRedirect }: StatusScreenProps) {
  return (
    <section aria-labelledby="status-heading" className="mx-auto w-full max-w-[1800px] px-4 py-[var(--gutter)] sm:px-6 lg:px-12">
      <div className={cn("rounded-panel p-8 sm:p-14 lg:p-20", tones[tone])}>
          <h1 id="status-heading" className="display-lg max-w-[18ch]">
            {title}
          </h1>
          <p className="lead mt-7 max-w-[38rem]">{message}</p>

          {details && details.length > 0 && (
            <dl className="mt-10 max-w-lg divide-y divide-ink/20 border-y border-ink/20 text-[15px]">
              {details.map((detail) => (
                <div key={detail.label} className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-ink/75">{detail.label}</dt>
                  <dd className="text-right font-semibold">{detail.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {(primary || secondary) && (
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              {primary && (
                <ButtonLink href={primary.href} size="lg" arrow>
                  {primary.label}
                </ButtonLink>
              )}
              {secondary && (
                <ButtonLink href={secondary.href} variant="secondary" size="lg">
                  {secondary.label}
                </ButtonLink>
              )}
            </div>
          )}

          {autoRedirect && <AutoRedirect {...autoRedirect} />}
      </div>
    </section>
  );
}
