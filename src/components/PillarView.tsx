import Link from "next/link";
import { getEssay, pillars, type Pillar } from "@/lib/content";
import { PillarVisual } from "./PillarVisual";
import { Container, Eyebrow, TextLink } from "./ui";
import { PatternsReflection } from "./PatternsReflection";
import { LedgerReflection } from "./LedgerReflection";
import { HorizonReflection } from "./HorizonReflection";

export function PillarView({ pillar }: { pillar: Pillar }) {
  const essay = getEssay(pillar.essaySlug);
  const others = pillars.filter((item) => item.slug !== pillar.slug);

  return (
    <article>
      <header>
        <Container className="grid gap-8 pt-28 pb-16 sm:pt-36 md:grid-cols-12 md:pt-40 md:pb-20">
          <div className="md:col-span-3">
            <Eyebrow>
              {pillar.index} / {pillar.domain}
            </Eyebrow>
          </div>
          <div className="md:col-span-8">
            <h1 className="font-serif text-6xl leading-[0.92] tracking-[-0.035em] text-balance sm:text-7xl lg:text-8xl">
              {pillar.name}
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl">
              {pillar.dek}
            </p>
          </div>
        </Container>
      </header>

      <PillarVisual variant={pillar.slug} />

      <section className="border-b border-line">
        <Container className="grid gap-12 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-4">
            <Eyebrow>What this room examines</Eyebrow>
          </div>
          <ol className="md:col-span-7 md:col-start-6">
            {pillar.themes.map((theme, index) => (
              <li
                key={theme.title}
                className="grid gap-3 border-t border-line py-8 sm:grid-cols-12 sm:gap-6"
              >
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted sm:col-span-2">
                  0{index + 1}
                </span>
                <h2 className="font-serif text-3xl tracking-[-0.03em] sm:col-span-4 sm:text-4xl">
                  {theme.title}
                </h2>
                <p className="text-base leading-relaxed text-ink-soft sm:col-span-6">
                  {theme.body}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section>
        <Container className="grid gap-10 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-4">
            <Eyebrow>A longer view</Eyebrow>
          </div>
          <div className="space-y-6 md:col-span-7 md:col-start-6">
            {pillar.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="font-serif text-2xl leading-snug tracking-[-0.02em] text-ink md:text-[1.7rem]"
              >
                {paragraph}
              </p>
            ))}
            <p className="pt-4 text-sm leading-relaxed text-muted">{pillar.note}</p>
          </div>
        </Container>
      </section>
{pillar.slug === "mind" && (
  <section className="border-t border-line">
    <Container className="py-16 md:py-24">
      <Eyebrow>Reflection · The Patterns</Eyebrow>
      <h2 className="mt-6 max-w-3xl font-serif text-4xl tracking-[-0.03em] md:text-6xl">
        Understand the patterns behind your behaviour.
      </h2>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
        Notice your emotional triggers, automatic reactions and recurring
        habits. Understanding a pattern is the first step towards changing it.
      </p>
      <div className="mt-12 bg-paper p-8 md:p-12">
        <Eyebrow>Exercise · 02</Eyebrow>
        <h3 className="mt-4 font-serif text-3xl">
          Recognise your patterns
        </h3>
        <PatternsReflection />
      </div>
    </Container>
  </section>
)}
{pillar.slug === "wealth" && (
  <section className="border-t border-line">
    <Container className="py-16 md:py-24">
      <Eyebrow>Reflection · The Ledger</Eyebrow>
      <h2 className="mt-6 max-w-3xl font-serif text-4xl tracking-[-0.03em] md:text-6xl">
        Understand your relationship with money.
      </h2>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
        Explore the beliefs, habits and decisions that shape your financial
        life. Build a clearer understanding of what money means to you.
      </p>
      <div className="mt-12 bg-paper p-8 md:p-12">
        <Eyebrow>Exercise · 03</Eyebrow>
        <h3 className="mt-4 font-serif text-3xl">
          Explore your money mindset
        </h3>
        <LedgerReflection />
      </div>
    </Container>
  </section>
)}
{pillar.slug === "potential" && (
  <section className="border-t border-line">
    <Container className="py-16 md:py-24">
      <Eyebrow>Reflection · The Horizon</Eyebrow>
      <h2 className="mt-6 max-w-3xl font-serif text-4xl tracking-[-0.03em] md:text-6xl">
        Create a clearer vision for your future.
      </h2>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
        Explore what matters to you, define the direction you want to take
        and turn your ambitions into meaningful next steps.
      </p>
      <div className="mt-12 bg-paper p-8 md:p-12">
        <Eyebrow>Exercise · 04</Eyebrow>
        <h3 className="mt-4 font-serif text-3xl">
          Define your horizon
        </h3>
        <HorizonReflection />
      </div>
    </Container>
  </section>
)}
      <section className="border-t border-line bg-paper">
        <Container className="grid gap-10 py-16 md:grid-cols-3 md:py-20">
          {essay ? (
            <div>
              <Eyebrow>From the journal</Eyebrow>
              <h2 className="mt-4 font-serif text-3xl tracking-[-0.03em]">
                {essay.title}
              </h2>
              <div className="mt-6">
                <TextLink href={`/journal/${essay.slug}`}>Read the essay</TextLink>
              </div>
            </div>
          ) : null}
          <div>
            <Eyebrow>The framework</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl tracking-[-0.03em]">
              The Human Blueprint
            </h2>
            <div className="mt-6">
              <TextLink href="/blueprint">View the framework</TextLink>
            </div>
          </div>
          <div>
            <Eyebrow>The other rooms</Eyebrow>
            <ul className="mt-4 space-y-3">
              {others.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={item.href}
                    className="font-serif text-3xl tracking-[-0.03em] hover:italic"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </article>
  );
}
