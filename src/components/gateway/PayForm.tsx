"use client";

import { useState, type FormEvent } from "react";
import { loadStripe, type Appearance } from "@stripe/stripe-js";
import { Elements, PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { formatCents } from "@/lib/utils";

/**
 * The live payment form. The card fields are Stripe's own Payment Element, served from Stripe in a
 * secure frame, so the card number never passes through this app. It also offers Apple Pay and Google
 * Pay where the device and the Stripe account support them.
 */
const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
const stripePromise = publishableKey ? loadStripe(publishableKey) : null;

const appearance: Appearance = {
  theme: "flat",
  variables: {
    colorPrimary: "#0b0c0d",
    colorBackground: "#ffffff",
    colorText: "#0b0c0d",
    colorTextSecondary: "#646464",
    colorDanger: "#b3261e",
    fontFamily: "'DM Sans', system-ui, sans-serif",
    fontSizeBase: "16px",
    spacingUnit: "4px",
    borderRadius: "12px",
  },
  rules: {
    ".Input": { border: "1px solid #e6e6e3", boxShadow: "none", padding: "14px 16px" },
    ".Input:hover": { border: "1px solid #8a8a86" },
    ".Input:focus": { border: "1px solid #0b0c0d", boxShadow: "0 0 0 1px #0b0c0d" },
    ".Label": { fontWeight: "600", fontSize: "13px", color: "#4c4f53" },
    ".Tab": { border: "1px solid #e6e6e3", boxShadow: "none" },
    ".Tab--selected": { border: "1px solid #0b0c0d", backgroundColor: "#f4f4f1", boxShadow: "none", color: "#0b0c0d" },
    ".Error": { fontSize: "14px" },
  },
};

const fonts = [{ cssSrc: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap" }];

interface PayFormProps {
  amount: number;
  currency: string;
  storeName: string;
  clientSecret: string;
  paymentIntentId: string;
}

export function PayForm(props: PayFormProps) {
  if (!stripePromise) {
    return (
      <p role="alert" className="rounded-card border border-ink px-4 py-3 text-[15px] font-medium">
        Card payments are not available right now. Please try again shortly, or contact support.
      </p>
    );
  }
  return (
    <Elements stripe={stripePromise} options={{ clientSecret: props.clientSecret, appearance, fonts }}>
      <Inner {...props} />
    </Elements>
  );
}

function Inner({ amount, currency, storeName, paymentIntentId }: PayFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [ready, setReady] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!stripe || !elements || processing) return;

    setProcessing(true);
    setError(null);

    // Checks the fields and collects them before confirming.
    const { error: submitError } = await elements.submit();
    if (submitError) {
      setError(submitError.message || "Please check your payment details.");
      setProcessing(false);
      return;
    }

    // Stripe sends the customer to /return once the payment is confirmed; that page shows the confirmation
    // and then sends them back to the store. This only resolves here when something went wrong, e.g. a
    // declined card.
    const { error: confirmError } = await stripe.confirmPayment({
      elements,
      confirmParams: { return_url: `${window.location.origin}/return?pi=${encodeURIComponent(paymentIntentId)}` },
    });

    if (confirmError) {
      setError(confirmError.message || "Something went wrong. Please try again.");
      setProcessing(false);
    }
  }

  return (
    <form onSubmit={onSubmit} aria-label="Payment details" className="flex flex-col gap-6">
      <PaymentElement
        options={{
          layout: "tabs",
          paymentMethodOrder: ["card", "apple_pay", "google_pay", "us_bank_account", "cashapp"],
        }}
        onReady={() => setReady(true)}
      />

      {error && (
        <p role="alert" className="rounded-card border border-ink px-4 py-3 text-[15px] font-medium">
          {error}
        </p>
      )}

      <Button type="submit" size="lg" fullWidth disabled={!stripe || !elements || !ready || processing}>
        <Lock aria-hidden className="size-4" strokeWidth={2} />
        {processing ? "Processing…" : `Pay ${formatCents(amount, currency)}`}
      </Button>

      <p className="text-center text-sm leading-relaxed text-muted">
        You are paying <span className="font-semibold text-ink">{storeName}</span>. Card details are entered in Stripe&rsquo;s
        secure form and never touch our servers.
      </p>
    </form>
  );
}
