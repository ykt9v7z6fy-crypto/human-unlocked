
import type { Metadata } from "next";
import { NewsletterForm } from "@/components/NewsletterForm";
import { Container, Eyebrow } from "@/components/ui";
import { blueprintModules } from "@/lib/content";
import { PracticeReflection } from "@/components/PracticeReflection";
import { BlueprintReflection } from "@/components/BlueprintReflection";

export const metadata: Metadata = {
  title: "The Human Blueprint",
  description:
    "A practical framework for understanding your identity, recognizing behavioral patterns, developing your relationship with money and turning self-awareness into meaningful action.",
};

const suited = [
  "People who want to understand themselves and their decisions more deeply.",
  "Readers who value psychology, reflection and practical personal development.",
  "People willing to question old patterns and apply what they learn.",
];

const unsuited = [
  "Anyone looking for an instant transformation or guaranteed results.",
  "Anyone seeking clinical treatment or personalized financial advice.",
  "Anyone expecting a finished product available for purchase on this site.",
];

export default function BlueprintPage() {
  return (
    <article>
      <header className="surface-ink bg-ink text-cream">
        <Container className="grid items-end gap-14 pt-28 pb-16 sm:pt-36 lg:grid-cols-12 lg:pt-40 lg:pb-24">
          <div className="lg:col-span-7">
            <Eyebrow tone="dark">
              A framework for understanding yourself
            </Eyebrow>
            <h1 className="mt-6 font-serif text-5xl leading-[0.92] tracking-[-0.035em] text-balance sm:text-7xl lg:text-8xl">
              The Human Blueprint
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-cream/75 md:text-xl">
              Understand who you are, why you behave the way you do and what
              you want to build. Five connected modules designed to turn
              self-awareness into a clearer direction and more intentional
              decisions.
            </p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <div className="flex aspect-[3/4] flex-col border border-cream/25 bg-[#1c1916] p-8 sm:p-10">
              <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.28em] text-beige">
                <span>HU</span>
                <span>Vol. I</span>
              </div>
              <div className="mt-auto">
                <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-beige">
                  Five modules · One framework
                </p>
                <p className="mt-4 font-serif text-4xl leading-[0.95] tracking-[-0.03em] sm:text-5xl">
                  Mind. Wealth. Potential.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </header>

      <section className="border-b border-line">
        <Container className="grid gap-8 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-4">
            <Eyebrow>The idea</Eyebrow>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <p className="font-serif text-3xl leading-snug tracking-[-0.03em] md:text-4xl">
              Real change begins when you understand what is shaping your
              choices.
            </p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft md:text-lg">
              Your identity influences your beliefs. Your beliefs influence
              your behavior. Your behavior shapes your habits and decisions.
              And those decisions gradually influence the direction of your
              life.
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft md:text-lg">
              The Human Blueprint connects these dimensions through five
              practical stages: self-awareness, behavioral patterns, money,
              direction and consistent action.
            </p>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16 md:py-24">
          <Eyebrow>Inside the framework</Eyebrow>
          <ol className="mt-10">
            {blueprintModules.map((module) => (
              <li
                key={module.index}
                className="grid gap-4 border-t border-line py-10 md:grid-cols-12 md:gap-8"
              >
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted md:col-span-2">
                  {module.index}
                </span>
                <h2 className="font-serif text-4xl tracking-[-0.03em] md:col-span-4 md:text-5xl">
                  {module.title}
                </h2>
                <p className="text-base leading-relaxed text-ink-soft md:col-span-6 md:text-lg">
                  {module.body}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-line">
        <Container className="py-16 md:py-24">
          <Eyebrow>Module 01 · The Mirror</Eyebrow>

          <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-tight tracking-[-0.03em] md:text-6xl">
            Who are you beneath the surface?
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
            Before you can understand where you are going, it helps to
            understand where you are starting. Explore your identity, values,
            strengths and beliefs — and consider how they influence the way
            you experience the world.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="border-t border-line pt-6">
              <h3 className="font-serif text-2xl">Your identity</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                Explore how you see yourself, which parts of your identity
                feel authentic and which may have been shaped by expectations
                or experiences.
              </p>
            </div>

            <div className="border-t border-line pt-6">
              <h3 className="font-serif text-2xl">Your core values</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                Discover what genuinely matters to you and whether your
                everyday decisions reflect those priorities.
              </p>
            </div>
          </div>

          <div className="mt-12 bg-paper p-8 md:p-12">
            <Eyebrow>Reflection · Exercise 01</Eyebrow>
            <h3 className="mt-4 font-serif text-3xl">
              Start with understanding yourself.
            </h3>
            <BlueprintReflection />
          </div>
        </Container>
      </section>

      <section className="border-t border-line">
        <Container className="py-16 md:py-24">
          <Eyebrow>Module 05 · The Practice</Eyebrow>
          <h2 className="mt-6 max-w-3xl font-serif text-4xl tracking-[-0.03em] md:text-6xl">
            Turn your insights into consistent action.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
            Understanding yourself is a starting point. Meaningful progress
            comes from applying what you learn. Build practical routines,
            create meaningful habits and develop a system that helps you move
            forward, even when motivation fades.
          </p>
          <div className="mt-12 bg-paper p-8 md:p-12">
            <Eyebrow>Reflection · Exercise 05</Eyebrow>
            <h3 className="mt-4 font-serif text-3xl">
              Build your personal practice.
            </h3>
            <PracticeReflection />
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-paper">
        <Container className="grid gap-14 py-16 md:grid-cols-2 md:py-24">
          <div>
            <Eyebrow>For</Eyebrow>
            <ul className="mt-6 space-y-5">
              {suited.map((item) => (
                <li
                  key={item}
                  className="border-t border-line pt-5 text-base leading-relaxed text-ink-soft"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Eyebrow>Not for</Eyebrow>
            <ul className="mt-6 space-y-5">
              {unsuited.map((item) => (
                <li
                  key={item}
                  className="border-t border-line pt-5 text-base leading-relaxed text-ink-soft"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="border-t border-line">
        <Container className="grid gap-10 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-5">
            <Eyebrow>Stay connected</Eyebrow>
            <h2 className="mt-4 font-serif text-4xl tracking-[-0.03em] md:text-5xl">
              Ideas worth returning to.
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-ink-soft">
              Explore new ideas on psychology, wealth and personal growth.
              When The Human Blueprint is ready, this is where we will share
              the news.
            </p>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <NewsletterForm id="blueprint-email" />
          </div>
        </Container>
      </section>
    </article>
  );
}
