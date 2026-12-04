import { siteConfig } from "@/config/site";
import { formatCents } from "@/lib/utils";
import type { PayOrder } from "@/lib/gateway/payments";

/**
 * The order summary shown before any card detail is entered. It always names the real seller, the
 * order and the amount, and says plainly that this page is operated by this site on the seller's behalf.
 */
export function OrderPanel({ order }: { order: PayOrder }) {
  const { store } = order;
  return (
    <aside
      aria-labelledby="pay-heading"
      className="on-dark rounded-panel bg-ink p-7 text-on-dark sm:p-10 lg:sticky lg:top-[calc(var(--header-h)+0.75rem)] lg:col-span-5"
    >
      <h1 id="pay-heading" className="display-md">
        Pay {store.name}
      </h1>

      <p className="meta mt-9 text-on-dark/60">Total due</p>
      <p className="display-lg mt-2 tabular-nums">{formatCents(order.amount, order.currency)}</p>

      <dl className="mt-10 divide-y divide-on-dark/15 border-y border-on-dark/15 text-[15px]">
        {order.label && (
          <div className="flex items-baseline justify-between gap-6 py-4">
            <dt className="text-on-dark/65">Order</dt>
            <dd className="text-right font-semibold">{order.label}</dd>
          </div>
        )}
        <div className="flex items-baseline justify-between gap-6 py-4">
          <dt className="text-on-dark/65">Seller</dt>
          <dd className="text-right font-semibold">
            <a href={store.url} className="underline decoration-teal decoration-2 underline-offset-4 hover:text-teal">
              {store.name}
            </a>
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-6 py-4">
          <dt className="text-on-dark/65">Card processing</dt>
          <dd className="text-right font-semibold">Stripe</dd>
        </div>
        {store.statementDescriptor && (
          <div className="flex items-baseline justify-between gap-6 py-4">
            <dt className="text-on-dark/65">Appears on statement as</dt>
            <dd className="text-right font-semibold">{store.statementDescriptor}</dd>
          </div>
        )}
      </dl>

      <p className="mt-8 text-sm leading-relaxed text-on-dark/70">
        This secure payment page is operated by {siteConfig.name} to collect payment for {store.name} orders. You are
        paying for your {store.name} order, and {store.name}&rsquo;s terms, shipping and refund policies apply to it.
        {store.supportEmail && (
          <>
            {" "}
            Questions about this order:{" "}
            <a
              href={`mailto:${store.supportEmail}`}
              className="font-semibold text-on-dark underline decoration-teal decoration-2 underline-offset-4"
            >
              {store.supportEmail}
            </a>
            .
          </>
        )}
      </p>
    </aside>
  );
}
