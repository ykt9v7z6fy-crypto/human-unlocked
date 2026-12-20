import Link from "next/link";
import type { ReactNode } from "react";

export function Container({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-14 ${className}`}
    >
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <p
      className={`text-[11px] font-medium uppercase tracking-[0.28em] ${
        tone === "dark" ? "text-beige" : "text-muted"
      }`}
    >
      {children}
    </p>
  );
}

export function TextLink({
  href,
  children,
  tone = "light",
}: {
  href: string;
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] ${
        tone === "dark" ? "text-cream" : "text-ink"
      }`}
    >
      <span className="border-b border-current pb-1">{children}</span>
      <span
        aria-hidden="true"
        className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
      >
        →
      </span>
    </Link>
  );
}

export function ButtonLink({
  href,
  children,
  tone = "light",
}: {
  href: string;
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  const styles =
    tone === "dark"
      ? "border-cream/40 text-cream hover:bg-cream hover:text-ink"
      : "border-ink text-ink hover:bg-ink hover:text-cream";

  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center border px-7 py-3.5 text-center text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${styles}`}
    >
      {children}
    </Link>
  );
}
