
import Link from "next/link";
import { pillars } from "@/lib/content";
import { NewsletterBand } from "./NewsletterBand";
import { PillarVisual } from "./PillarVisual";
import { ButtonLink, Container, Eyebrow } from "./ui";

export function HomeView() {
  return (
    <>
      <section className="relative flex min-h-svh flex-col">
        <Container className="flex flex-1 flex-col justify-end pt-28 pb-10 sm:pt-32">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Eyebrow>Psychology · Wealth · Human Potential</Eyebrow>
              <h1 className="mt-6 max-w-5xl font-serif text-[2.65rem] leading-[0.92] tracking-[-0.035em] text-balance sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.35rem]">
                Understand Yourself. Understand Your World. Unlock What’s Possible.
              </h1>
            </div>
            <div className="hidden lg:col-span-4 lg:block">
              <div className="flex aspect-[4/5] flex-col justify-between border border-ink/15 p-8">
                <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted">
                  Explore three dimensions
                </p>
                <div className="space-y-1">
                  <p className="font-serif text-4xl tracking-[-0.03em]">Mind</p>
                  <p className="font-serif text-4xl tracking-[-0.03em]">Wealth</p>
                  <p className="font-serif text-4xl tracking-[-0.03em] italic">
                    Potential
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Explore how your mind shapes your decisions, how money
                  shapes your choices, and how intentional growth changes
                  your direction.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-12 flex flex-col gap-8 border-t border-line pt-6 md:mt-16 md:flex-row md:items-end md:justify-between">
            <p className="max-w-md text-base leading-relaxed text-ink-soft">
              Your thoughts influence your actions. Your habits shape your
              future. Your decisions create possibilities. Explore the ideas
              behind all three — and learn how to put them into practice.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/mind">Explore the mind</ButtonLink>
              <ButtonLink href="/blueprint">Discover the Blueprint</ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-line" aria-labelledby="studio-heading">
        <Container className="grid gap-10 py-24 md:grid-cols-12 md:py-36">
          <div className="md:col-span-4">
            <Eyebrow>About Human Unlocked</Eyebrow>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <h2
              id="studio-heading"
              className="font-serif text-3xl leading-snug tracking-[-0.03em] text-balance sm:text-4xl md:text-[2.75rem]"
            >
              The more you understand what drives you, the more consciously
              you can shape where you go.
            </h2>
            <div className="mt-8 space-y-6 text-base leading-relaxed text-ink-soft md:text-lg">
              <p>
                Human Unlocked explores the forces that shape human behavior:
                the way we think, the way we relate to money, and the way we
                grow. We bring together psychology, research and practical
                ideas to make complex subjects easier to understand and use.
              </p>
              <p>
                Why do we repeat patterns we want to break? What shapes our
                financial decisions? How do our beliefs influence what we
                believe is possible? We explore questions like these and
                connect the answers to everyday life.
              </p>
              <p>
                Knowledge is only the beginning. Through{" "}
                <Link
                  href="/blueprint"
                  className="border-b border-ink/30 text-ink"
                >
                  The Human Blueprint
                </Link>
                , we are developing a practical framework to help you reflect
                on your patterns, clarify your priorities and turn insight
                into intentional action.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <div>
        {pillars.map((pillar, index) => (
          <section key={pillar.slug} className="border-t border-line">
            <Link
              href={pillar.href}
              className="group grid min-h-[80vh] lg:grid-cols-2"
            >
              <div
                className={`flex flex-col justify-between gap-16 px-5 py-12 sm:px-8 sm:py-16 lg:px-14 lg:py-20 ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.28em] text-muted">
                  <span>{pillar.index}</span>
                  <span>Explore</span>
                </div>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-beige-deep">
                    {pillar.domain}
                  </p>
                  <h2 className="mt-4 font-serif text-5xl leading-[0.92] tracking-[-0.035em] text-balance sm:text-6xl lg:text-7xl xl:text-8xl">
                    {pillar.name}
                  </h2>
                  <p className="mt-8 max-w-md text-base leading-relaxed text-ink-soft md:text-lg">
                    {pillar.homeLead}
                  </p>
                  <span className="mt-10 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em]">
                    Explore the topic
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 motion-safe:group-hover:translate-x-1.5"
                    >
                      →
                    </span>
                  </span>
                </div>
              </div>
              <PillarVisual variant={pillar.slug} />
            </Link>
          </section>
        ))}
      </div>

      <section className="border-t border-line bg-[#eae5dc]">
        <Container className="grid items-center gap-12 py-24 md:grid-cols-12 md:py-32">
          <div className="md:col-span-7">
            <Eyebrow>The Premium Experience</Eyebrow>
            <h2 className="mt-6 max-w-2xl font-serif text-5xl leading-[0.95] tracking-[-0.035em] sm:text-6xl lg:text-7xl">
              Become the person you choose to be.
            </h2>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-ink-soft md:text-lg">
              A 28-day journey into your psychology, mindset, direction
              and relationship with wealth. Understand the patterns
              shaping your life and learn how to create meaningful change.
            </p>
            <div className="mt-10">
              <ButtonLink href="/premium">
                Explore Premium
              </ButtonLink>
            </div>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <div className="flex aspect-[4/5] flex-col justify-between bg-[#211e1a] p-8 text-cream sm:p-10">
              <div className="flex justify-between text-[10px] uppercase tracking-[0.25em] text-beige">
                <span>Human Unlocked</span>
                <span>01 — 28</span>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.25em] text-beige">
                  A guided transformation
                </p>
                <p className="mt-5 font-serif text-5xl leading-[0.95]">
                  Your next chapter starts within.
                </p>
              </div>

              <div className="border-t border-cream/25 pt-5 text-xs uppercase tracking-[0.18em] text-cream/70">
                Mind · Mindset · Direction · Wealth
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="surface-ink border-t border-ink bg-ink text-cream">
        <Container className="grid items-center gap-14 py-20 md:py-28 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <Eyebrow tone="dark">Your next step</Eyebrow>
            <h2 className="mt-6 font-serif text-5xl leading-[0.92] tracking-[-0.035em] text-balance sm:text-6xl lg:text-7xl">
              The Human Blueprint
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-cream/75 md:text-lg">
              A guided framework for understanding who you are today,
              recognizing the patterns that shape your choices, exploring
              your relationship with money and creating a more intentional
              direction for your future.
            </p>
            <div className="mt-10">
              <ButtonLink href="/blueprint" tone="dark">
                Discover the Blueprint
              </ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="mx-auto flex aspect-[3/4] max-w-sm flex-col border border-cream/25 bg-[#1c1916] p-8 sm:p-10">
              <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.28em] text-beige">
                <span>HU</span>
                <span>In development</span>
              </div>
              <div className="mt-auto">
                <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-beige">
                  A personal development framework
                </p>
                <p className="mt-4 font-serif text-5xl leading-[0.92] tracking-[-0.03em]">
                  The Human Blueprint
                </p>
                <p className="mt-6 text-sm text-cream/70">
                  Understand. Reflect. Develop.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <NewsletterBand />
    </>
  );
}

