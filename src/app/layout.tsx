import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Header, HeaderFallback } from "@/components/Header";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
  display: "swap",
});

const description =
  "Human Unlocked is an editorial studio for psychology, wealth, and personal potential. Understand yourself. Unlock your potential.";

export const metadata: Metadata = {
  title: {
    default: "Human Unlocked",
    template: "%s · Human Unlocked",
  },
  description,
  applicationName: "Human Unlocked",
  openGraph: {
    title: "Human Unlocked",
    description,
    type: "website",
    locale: "en",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream font-sans text-ink">
        <a
          href="#content"
          className="fixed top-0 left-4 z-[70] -translate-y-full bg-ink px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-cream focus:translate-y-4"
        >
          Skip to content
        </a>
        <Suspense fallback={<HeaderFallback />}>
          <Header />
        </Suspense>
        <main id="content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
