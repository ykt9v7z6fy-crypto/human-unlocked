import Link from "next/link";
import { Container, Eyebrow } from "@/components/ui";
import { ProgressOverview } from "@/components/ProgressOverview";

export default function ProgressPage() {
  return (
    <main>
      <Container className="pt-28 pb-24 sm:pt-36 md:pt-40">
        <div className="max-w-3xl">
          <Eyebrow>Your personal journey</Eyebrow>

          <h1 className="mt-6 font-serif text-5xl leading-[0.95] tracking-[-0.03em] sm:text-6xl md:text-7xl">
            Your progress,
            <br />
            your evolution.
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft">
            Growth is not a single moment. It is the result of the small
            decisions, reflections and actions you make every day.
          </p>
        </div>

        <div className="mt-20 grid gap-8 border-y border-line py-10 sm:grid-cols-3">
          <div>
            <Eyebrow>Mind</Eyebrow>
            <p className="mt-4 font-serif text-3xl">01</p>
            <p className="mt-2 text-sm text-ink-soft">
              Understand your patterns.
            </p>
          </div>

          <div>
            <Eyebrow>Wealth</Eyebrow>
            <p className="mt-4 font-serif text-3xl">02</p>
            <p className="mt-2 text-sm text-ink-soft">
              Understand your relationship with money.
            </p>
          </div>

          <div>
            <Eyebrow>Potential</Eyebrow>
            <p className="mt-4 font-serif text-3xl">03</p>
            <p className="mt-2 text-sm text-ink-soft">
              Turn intention into action.
            </p>
          </div>
        </div>
<ProgressOverview />
        <div className="mt-20 max-w-3xl">
          <Eyebrow>Your next step</Eyebrow>

          <h2 className="mt-5 font-serif text-4xl tracking-tight sm:text-5xl">
            Growth begins with awareness.
          </h2>

          <p className="mt-5 leading-relaxed text-ink-soft">
            Explore an idea, reflect on what it means to you, and put one
            small insight into practice.
          </p>

          <Link
            href="/journal"
            className="mt-8 inline-block border border-ink px-7 py-4 text-[11px] font-medium uppercase tracking-[0.18em] transition hover:bg-ink hover:text-white"
          >
            Explore the journal
          </Link>
        </div>
      </Container>
    </main>
  );
}