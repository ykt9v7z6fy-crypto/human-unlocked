import Link from "next/link";

export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  const color = tone === "dark" ? "text-cream" : "text-ink";

  return (
    <Link
      href="/"
      aria-label="Human Unlocked, home"
      className={`inline-flex flex-col leading-none ${color}`}
    >
      <span className="text-[12px] font-medium tracking-[0.34em] sm:text-[13px]">
        HUMAN
      </span>
      <span className="mt-1 text-[12px] font-medium tracking-[0.34em] opacity-70 sm:text-[13px]">
        UNLOCKED
      </span>
    </Link>
  );
}
