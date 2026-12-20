import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "This version of Human Unlocked does not create accounts, take payment, or store newsletter subscriptions.",
};

export default function PrivacyPage() {
  return (
    <article>
      <PageHero
        eyebrow="Privacy"
        title="What this version of the site does with you."
        lede="Very little. This note describes the site as it is today, not a future product with accounts or payments."
      />
      <Container className="max-w-3xl space-y-6 py-16 text-base leading-relaxed text-ink-soft md:py-24 md:text-lg">
        <p>
          Human Unlocked does not create user accounts and does not process
          payments. There is nothing to sign in to, and nothing to buy.
        </p>
        <p>
          The email field on the letter is a visual placeholder. When you
          submit it, the address stays in your browser long enough to show a
          confirmation on the page. It is not transmitted to us and it is not
          stored as a subscription.
        </p>
        <p>
          We do not publish testimonials, and we do not ask you for a story we
          can use as proof. If the studio later collects an address, opens an
          account, or takes payment, this page will be rewritten to match that
          reality before those features appear.
        </p>
        <p>
          Social links in the footer lead to notes on this website. They do
          not lead to external profiles, because those channels are not open.
        </p>
      </Container>
    </article>
  );
}
