import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "light" | "outline-light";
export type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-ink text-canvas border border-ink hover:bg-ink-2/85",
  secondary: "bg-transparent text-ink border border-ink/20 hover:border-ink",
  light: "bg-on-dark text-ink border border-on-dark hover:bg-canvas hover:border-canvas",
  "outline-light":
    "bg-transparent text-on-dark border border-on-dark/30 hover:border-on-dark",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-[13px]",
  md: "h-11 px-5 text-sm",
  lg: "h-[3.25rem] px-7 text-[15px]",
};

interface StyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

export function buttonClasses({
  variant = "primary",
  size = "md",
  fullWidth,
  className,
}: StyleProps) {
  return cn(
    "group/btn inline-flex select-none items-center justify-center gap-2.5 rounded-control text-center font-semibold",
    "transition-colors duration-300 ease-out",
    "disabled:pointer-events-none disabled:opacity-45",
    variants[variant],
    sizes[size],
    fullWidth && "w-full",
    className,
  );
}

function Arrow() {
  return (
    <ArrowRight
      aria-hidden
      className="size-4 transition-transform duration-300 ease-out group-hover/btn:translate-x-0.5"
      strokeWidth={2}
    />
  );
}

/* Native button ------------------------------------------------------------ */

interface ButtonProps
  extends StyleProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> {
  arrow?: boolean;
}

export function Button({
  variant,
  size,
  fullWidth,
  className,
  arrow,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, fullWidth, className })}
      {...rest}
    >
      {children}
      {arrow && <Arrow />}
    </button>
  );
}

/* Link styled as a button -------------------------------------------------- */

interface ButtonLinkProps extends StyleProps {
  href: string;
  arrow?: boolean;
  prefetch?: boolean;
  onClick?: () => void;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant,
  size,
  fullWidth,
  className,
  arrow,
  prefetch,
  onClick,
  children,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      prefetch={prefetch}
      onClick={onClick}
      className={buttonClasses({ variant, size, fullWidth, className })}
    >
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

/* Inline link -------------------------------------------------------------- */

interface TextLinkProps {
  href: string;
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
  onClick?: () => void;
}

/** Quiet inline link with a trailing arrow. */
export function TextLink({
  href,
  children,
  tone = "dark",
  className,
  onClick,
}: TextLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "group/link inline-flex items-center gap-2 py-1 text-sm font-medium underline-offset-4 hover:underline",
        tone === "dark" ? "text-ink" : "text-on-dark",
        className,
      )}
    >
      {children}
      <ArrowRight
        aria-hidden
        className="size-4 transition-transform duration-300 ease-out group-hover/link:translate-x-0.5"
        strokeWidth={2}
      />
    </Link>
  );
}
