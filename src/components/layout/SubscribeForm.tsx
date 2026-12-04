"use client";

import { useId, useState, type FormEvent } from "react";
import { siteConfig } from "@/config/site";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Status = { kind: "idle" } | { kind: "error"; message: string } | { kind: "opened" };

/**
 * Email updates sign-up. There is no mailing-list service connected yet, so the
 * form writes the request as an email to support and says exactly that. Nothing
 * is sent until the visitor sends it.
 */
export function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const inputId = useId();
  const messageId = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();

    if (!EMAIL_PATTERN.test(value)) {
      setStatus({
        kind: "error",
        message: value
          ? "That doesn’t look like a valid email. Try name@example.com."
          : "Please enter your email address.",
      });
      return;
    }

    const subject = encodeURIComponent("Add me to Biolarus Health updates");
    const body = encodeURIComponent(`Please add ${value} to your email updates.`);
    window.location.href = `mailto:${siteConfig.supportEmail}?subject=${subject}&body=${body}`;
    setStatus({ kind: "opened" });
  }

  const error = status.kind === "error";

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <label htmlFor={inputId} className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <input
          id={inputId}
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status.kind !== "idle") setStatus({ kind: "idle" });
          }}
          placeholder="Email address"
          aria-invalid={error}
          aria-describedby={messageId}
          className="h-[3.25rem] w-full min-w-0 shrink-0 rounded-control border border-on-dark/20 bg-transparent px-5 text-on-dark placeholder:text-on-dark/50 focus:border-on-dark focus:outline-none sm:flex-1 sm:shrink"
        />
        <button
          type="submit"
          className="h-[3.25rem] shrink-0 rounded-control bg-on-dark px-7 text-[15px] font-medium text-ink transition-colors hover:bg-canvas"
        >
          Subscribe
        </button>
      </div>
      <p
        id={messageId}
        role={error ? "alert" : "status"}
        className="mt-3 min-h-[2.75rem] text-[13px] leading-relaxed text-on-dark/60"
      >
        {status.kind === "error" && status.message}
        {status.kind === "opened" &&
          `Your email app should open with the message ready. Send it to finish. If nothing opened, write to ${siteConfig.supportEmail}.`}
        {status.kind === "idle" &&
          "Opens a ready-written message in your email app. Ask to be removed at any time."}
      </p>
    </form>
  );
}
