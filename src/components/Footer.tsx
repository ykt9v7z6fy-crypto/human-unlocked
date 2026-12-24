import Link from "next/link";
import {
  copyrightYear,
  footerExplore,
  socialLinks,
  studioNav,
} from "@/lib/content";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-line bg-cream">
      <div className="mx-auto grid w-full max-w-[1400px] gap-14 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:px-14 lg:py-20">
        <div className="lg:col-span-5">
          <Logo />
          <p className="mt-8 max-w-sm text-base leading-relaxed text-ink-soft">
            An editorial studio for the mind, wealth, and human potential.
            Understand yourself. Unlock your potential.
          </p>
        </div>
        <nav className="lg:col-span-3" aria-label="Explore">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted">
            Explore
          </p>
          <ul className="mt-6 space-y-3">
            {footerExplore.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-ink-soft transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="lg:col-span-2" aria-label="Studio">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted">
            Studio
          </p>
          <ul className="mt-6 space-y-3">
            {studioNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-ink-soft transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="lg:col-span-2" aria-label="Social">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted">
            Follow
          </p>
          <ul className="mt-6 space-y-3">
            {socialLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-sm text-ink-soft transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-3 px-5 py-6 text-xs uppercase tracking-[0.16em] text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-14">
         
<p>© {copyrightYear} Human Unlocked</p>

<div className="flex flex-wrap gap-5">
  <Link
    href="/privacy"
    className="transition-colors hover:text-ink"
  >
    Privacy Policy
  </Link>
  <Link
    href="/terms"
    className="transition-colors hover:text-ink"
  >
    Terms of Service
  </Link>
  <Link
  href="/contact"
  className="transition-colors hover:text-ink"
>
  Contact
</Link>
</div>

<p>Mind · Wealth · Potential</p>

        </div>
      </div>
    </footer>
  );
}
