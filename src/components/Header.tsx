"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { primaryNav, studioNav } from "@/lib/content";
import { Logo } from "./Logo";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenPath(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-14">
        <Logo />
        <nav className="hidden items-center gap-6 xl:gap-8 lg:flex" aria-label="Primary">
          {primaryNav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`border-b pb-1 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                  active
                    ? "border-ink text-ink"
                    : "border-transparent text-ink-soft hover:border-ink/40 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <button
          type="button"
          className="text-[11px] font-medium uppercase tracking-[0.22em] text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <div
          id="mobile-navigation"
          className="fixed inset-0 top-16 z-40 overflow-y-auto bg-cream sm:top-20 lg:hidden"
        >
          <nav
            className="mx-auto flex min-h-full w-full max-w-[1400px] flex-col px-5 py-8 sm:px-8"
            aria-label="Mobile"
          >
            <ul className="flex flex-col">
              {primaryNav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href} className="border-b border-line">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="flex items-baseline justify-between py-5 font-serif text-4xl tracking-[-0.03em] sm:text-5xl"
                    >
                      {item.label}
                      <span className="font-sans text-[11px] uppercase tracking-[0.22em] text-muted">
                        {active ? "Here" : "Enter"}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <ul className="mt-10 flex flex-col gap-4">
              {studioNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[11px] font-medium uppercase tracking-[0.22em] text-ink-soft"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export function HeaderFallback() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-14">
        <Logo />
        <nav className="hidden items-center gap-6 xl:gap-8 lg:flex" aria-label="Primary">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border-b border-transparent pb-1 text-[11px] font-medium uppercase tracking-[0.18em] text-ink-soft"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-ink lg:hidden">
          Menu
        </span>
      </div>
    </header>
  );
}
