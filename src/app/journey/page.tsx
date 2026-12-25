
import type { Metadata } from "next";
import { Container, Eyebrow } from "@/components/ui";
import JourneyProgram from "@/components/JourneyProgram";
import JourneyAccess from "@/components/JourneyAccess";
import CheckoutButton from "@/components/CheckoutButton";

export const metadata: Metadata = {
  title: "The Human Unlocked Journey",
  description:
    "A 30-day guided personal growth experience to understand yourself, change your patterns and build your future.",
};

const weeks = [
  {
    number: "01",
    title: "Understand Yourself",
    subtitle: "Discover your identity, thoughts, emotions and beliefs.",
    days: "Days 1–7",
  },
  {
    number: "02",
    title: "Break Your Patterns",
    subtitle: "Recognize the habits and patterns holding you back.",
    days: "Days 8–14",
  },
  {
    number: "03",
    title: "Discover Your Direction",
    subtitle: "Reconnect with your values, ambitions and vision.",
    days: "Days 15–21",
  },
  {
    number: "04",
    title: "Build Your Future",
    subtitle: "Turn self-understanding into meaningful daily action.",
    days: "Days 22–30",
  },
];

const benefits = [
  {
    number: "01",
    title: "Understand yourself",
    description:
      "Explore the thoughts, beliefs and experiences that influence the way you see yourself and your life.",
  },
  {
    number: "02",
    title: "Recognize your patterns",
    description:
      "Identify recurring habits, reactions and behaviors that may be keeping you from moving forward.",
  },
  {
    number: "03",
    title: "Find your direction",
    description:
      "Clarify what matters to you, what you want to achieve and what kind of future you want to create.",
  },
  {
    number: "04",
    title: "Take intentional action",
    description:
      "Turn what you learn into practical exercises, decisions and habits you can apply in everyday life.",
  },
];

export default function JourneyPage() {
  return (
    <main>
      <header className="surface-ink bg-ink text-cream">
        <Container className="py-28 sm:py-36 md:py-44">
          <Eyebrow tone="dark">
            The Human Unlocked Experience
          </Eyebrow>

          <h1 className="mt-8 max-w-4xl font-serif text-6xl leading-[0.95] tracking-[-0.04em] sm:text-8xl">
            Become the person
            <br />
            you choose to be.
          </h1>

          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-cream/75 sm:text-xl">
            A guided 30-day journey to understand yourself,
            recognize the patterns shaping your life and start
            building a future that reflects who you truly want to be.
          </p>

          <a
            href="#program"
            className="mt-10 inline-flex items-center border border-cream/40 px-8 py-4 text-xs uppercase tracking-[0.18em] transition hover:bg-cream hover:text-ink"
          >
            Explore your journey →
          </a>

          <p className="mt-10 text-[11px] uppercase tracking-[0.22em] text-beige">
            30 days · 4 stages · One personal journey
          </p>
        </Container>
      </header>

      <section>
        <Container className="py-20 md:py-28">
          <Eyebrow>Why this journey</Eyebrow>

          <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-tight tracking-[-0.03em] sm:text-6xl">
            You cannot change what you do not understand.
          </h2>

          <p className="mt-8 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
            The way you think, the decisions you make and the habits
            you repeat all influence the direction of your life.
            But real change starts with understanding what is
            happening beneath the surface.
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
            The Human Unlocked Journey gives you a structured space
            to explore yourself, question old patterns and turn
            new insights into practical action.
          </p>
        </Container>
      </section>

      <section className="border-t border-line bg-paper">
        <Container className="py-20 md:py-28">
          <Eyebrow>What you will work on</Eyebrow>

          <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-tight sm:text-6xl">
            Growth begins within. It changes everything beyond.
          </h2>

          <div className="mt-16 grid gap-10 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div
                key={benefit.number}
                className="border-t border-line pt-6"
              >
                <p className="text-xs tracking-[0.2em] text-beige-deep">
                  {benefit.number}
                </p>

                <h3 className="mt-5 font-serif text-3xl">
                  {benefit.title}
                </h3>

                <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-20 md:py-28">
          <Eyebrow>Your 30-day experience</Eyebrow>

          <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-tight tracking-[-0.03em] sm:text-6xl">
            Four stages. One meaningful transformation.
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
            Each stage builds on the previous one. You move from
            understanding yourself to creating practical changes
            in the way you think, decide and act.
          </p>

          <div className="mt-16">
            {weeks.map((week) => (
              <div
                key={week.number}
                className="grid gap-5 border-t border-line py-10 sm:grid-cols-12 sm:gap-8"
              >
                <p className="text-xs tracking-[0.2em] text-beige-deep sm:col-span-1">
                  {week.number}
                </p>

                <div className="sm:col-span-7">
                  <h3 className="font-serif text-3xl sm:text-4xl">
                    {week.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    {week.subtitle}
                  </p>
                </div>

                <p className="text-xs uppercase tracking-[0.15em] text-muted sm:col-span-4 sm:text-right">
                  {week.days}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-paper">
        <Container className="py-20 md:py-28">
          <Eyebrow>How it works</Eyebrow>

          <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-tight sm:text-6xl">
            Not just information. A process you actively take part in.
          </h2>

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-beige-deep">
                Every day
              </p>
              <h3 className="mt-4 font-serif text-2xl">
                Learn
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                Explore a new idea through a focused daily lesson.
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-beige-deep">
                Every day
              </p>
              <h3 className="mt-4 font-serif text-2xl">
                Practise
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                Apply what you learn through a practical exercise.
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-beige-deep">
                Every day
              </p>
              <h3 className="mt-4 font-serif text-2xl">
                Reflect
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                Write down your thoughts and follow your progress.
              </p>
            </div>
          </div>
        </Container>
      </section>

<section id="pricing" className="border-t border-line">
  <Container className="py-20 md:py-28">
    <Eyebrow>Choose your experience</Eyebrow>

    <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-tight sm:text-6xl">
      Invest in understanding yourself.
    </h2>

    <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
      Start with a guided 30-day experience or continue your
      personal growth with full Premium access.
    </p>

    <div className="mt-14 grid gap-6 md:grid-cols-2">
      <div className="border border-line p-8 sm:p-10">
        <p className="text-xs uppercase tracking-[0.18em] text-beige-deep">
          One-time purchase
        </p>

        <h3 className="mt-5 font-serif text-3xl">
          The Human Unlocked Journey
        </h3>

        <p className="mt-6 font-serif text-5xl">
          €29.99
        </p>

        <p className="mt-3 text-sm text-ink-soft">
          One payment. Permanent access to your 30-day journey.
        </p>

        <div className="my-8 border-t border-line" />

        <ul className="space-y-4 text-sm leading-relaxed text-ink-soft">
          <li>30 guided daily lessons</li>
          <li>Practical exercises and reflections</li>
          <li>Four personal growth stages</li>
          <li>Save your answers and track your progress</li>
          <li>Permanent access to the purchased Journey</li>
        </ul>
<CheckoutButton productKey="human_unlocked_journey" />
        <p className="mt-10 text-xs uppercase tracking-[0.15em] text-muted">
          One payment · No subscription
        </p>
      </div>

      <div className="border border-ink bg-ink p-8 text-cream sm:p-10">
        <p className="text-xs uppercase tracking-[0.18em] text-beige">
          Full membership
        </p>

        <h3 className="mt-5 font-serif text-3xl">
          HUMAN UNLOCKED Premium
        </h3>

        <p className="mt-6 font-serif text-5xl">
          €14.99
          <span className="ml-2 text-base text-cream/60">
            / month
          </span>
        </p>

        <p className="mt-3 text-sm text-cream/70">
          Continuous access to your personal growth platform.
        </p>

        <div className="my-8 border-t border-cream/20" />

        <ul className="space-y-4 text-sm leading-relaxed text-cream/80">
          <li>Everything in The Human Unlocked Journey</li>
          <li>Premium psychology and self-awareness content</li>
          <li>Wealth and money mindset learning</li>
          <li>Personal development learning paths</li>
          <li>Practical exercises and progress tracking</li>
          <li>New Premium programs as they become available</li>
        </ul>
<CheckoutButton
  productKey="human_unlocked_premium"
  dark
/>
        <p className="mt-10 text-xs uppercase tracking-[0.15em] text-beige">
          Monthly billing · Cancel anytime
        </p>
      </div>
    </div>

    <p className="mt-8 max-w-2xl text-xs leading-relaxed text-muted">
      Prices are planned launch prices. Payment and membership
      activation will become available once checkout is connected.
    </p>

<div className="mt-16 border-t border-line pt-10">
  <Eyebrow>Which experience is right for you?</Eyebrow>

  <div className="mt-8 grid gap-10 sm:grid-cols-2">
    <div>
      <h3 className="font-serif text-2xl">
        Choose the Journey if...
      </h3>

      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        You want a structured starting point, prefer a one-time
        payment and want to focus on completing the 30-day program
        at your own pace.
      </p>
    </div>

    <div>
      <h3 className="font-serif text-2xl">
        Choose Premium if...
      </h3>

      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        You want continuous access to the platform, deeper
        learning experiences and an ongoing space for personal growth.
      </p>
    </div>
  </div>

  <div className="mt-12 border-t border-line pt-8">
    <h3 className="font-serif text-2xl">
      Your membership, your choice.
    </h3>

    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">
      Premium is billed monthly and can be cancelled at any time.
      If you cancel, your Premium access continues until the end
      of your current billing period. Any Journey purchased
      separately remains yours permanently.
    </p>
  </div>
</div>

  </Container>
</section>

      <section>
        <Container className="py-20 md:py-28">
          <Eyebrow>The outcome</Eyebrow>

          <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-tight sm:text-6xl">
            Understand yourself. Build your future.
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
            Thirty days of intentional learning, reflection and
            action can give you a stronger foundation for the
            person you want to become.
          </p>

          <a
            href="#program"
            className="mt-10 inline-flex border border-ink px-8 py-4 text-xs uppercase tracking-[0.18em] transition hover:bg-ink hover:text-cream"
          >
            Begin your journey →
          </a>
        </Container>
      </section>

    <section
  id="program"
  className="border-t border-line bg-paper"
>
  <JourneyAccess />
</section>

    </main>
  );
}
