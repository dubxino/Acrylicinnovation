import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type ButtonLinkProps = ComponentPropsWithoutRef<typeof Link> & {
  variant?: "primary" | "secondary" | "text";
};

const variants = {
  primary:
    "border border-neutral-950 bg-neutral-950 text-white hover:border-accent hover:bg-accent",
  secondary:
    "border border-neutral-400 bg-transparent text-neutral-950 hover:border-accent hover:text-accent-strong",
  text: "text-neutral-950 underline decoration-neutral-300 underline-offset-4 hover:text-accent-strong hover:decoration-accent",
};

export function ButtonLink({
  className = "",
  variant = "primary",
  ...props
}: ButtonLinkProps) {
  const sizing =
    variant === "text"
      ? "inline-flex items-center gap-2 font-semibold"
      : "inline-flex min-h-12 items-center justify-center gap-2 px-6 py-3 text-sm font-semibold transition-colors";

  return (
    <Link
      className={`${sizing} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
