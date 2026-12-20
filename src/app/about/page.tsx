import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Container, Eyebrow, TextLink } from "@/components/ui";
import { pillars } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Human Unlocked is an editorial studio for psychology, wealth, and personal potential.",
};

export default function AboutPage() {
  return (
    <article>
      <PageHero
        eyebrow="About the studio"
        title="A house for the examined life."
        lede="Human Unlocked exists for people who want clearer thinking, a more deliberate relationship with money, and a practice equal to their potential."
      />
      <section>
        <Container className="grid gap-10 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-4">
            <Eyebrow>What we are</Eyebrow>
          </div>
          <div className="space-y-6 font-serif text-2xl leading-snug tracking-[-0.02em] md:col-span-7 md:col-start-6 md:text-[1.7rem]">
            <p>
              The studio works across three pillars: The Mind, The Wealth, and
              The Potential. They are separated so each can be studied
              properly. They belong together because a life is not lived in
              departments.
            </p>
            <p>
              The public work is writing. The central work in preparation is
              The Human Blueprint, a digital framework rather than a course, a
              community, or a feed. We would rather finish one serious thing
              than announce a dozen.
            </p>
            <p>
              The studio is new. The questions are not. How do you see
              yourself accurately? What is money doing to your choices? What
              are you actually willing to practice?
            </p>
          </div>
        </Container>
      </section>
      <section className="border-t border-line">
        <Container className="grid gap-12 py-16 md:grid-cols-3 md:py-24">
          {pillars.map((pillar) => (
            <div key={pillar.slug}>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
                {pillar.index}
              </p>
              <h2 className="mt-4 font-serif text-4xl tracking-[-0.03em]">
                {pillar.name}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                {pillar.domain}
              </p>
              <div className="mt-6">
                <TextLink href={pillar.href}>Enter</TextLink>
              </div>
            </div>
          ))}
        </Container>
      </section>
      <section className="border-t border-line bg-paper">
        <Container className="grid gap-10 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-4">
            <Eyebrow>What we will not do</Eyebrow>
          </div>
          <ul className="space-y-5 md:col-span-7 md:col-start-6">
            {[
              "Invent testimonials, follower counts, or results we cannot stand behind.",
              "Promise a new personality, a new income, or a transformation on a schedule.",
              "Present educational writing as therapy, or as personalized financial advice.",
              "Take payment or open accounts until the work, and the house around it, are actually ready.",
            ].map((item) => (
              <li
                key={item}
                className="border-t border-line pt-5 text-base leading-relaxed text-ink-soft"
              >
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </article>
  );
}
