
import Link from "next/link";
import { Container, Eyebrow } from "@/components/ui";

const weeks = [
  {
    number: "01",
    title: "The Psychology of You",
    description:
      "Understand your personality, emotional patterns and the experiences shaping how you see yourself.",
  },
  {
    number: "02",
    title: "The Power of Mindset",
    description:
      "Explore limiting beliefs, confidence and the psychology behind the way you think and act.",
  },
  {
    number: "03",
    title: "The Art of Direction",
    description:
      "Discover what matters to you, develop clarity and start making intentional decisions.",
  },
  {
    number: "04",
    title: "The Psychology of Wealth",
    description:
      "Understand your relationship with money, success, ambition and long-term growth.",
  },
];

const checkoutLink = "/login?next=%2Fpremium%2Fcheckout";

export default function PremiumPage() {
  return (
    <main>
      <section className="bg-cream">
        <Container className="py-28 sm:py-36 md:py-44">
          <div className="mx-auto max-w-4xl text-center">
            <Eyebrow>HUMAN UNLOCKED · PREMIUM</Eyebrow>

            <h1 className="mt-8 font-serif text-5xl leading-[0.98] tracking-[-0.04em] sm:text-7xl md:text-8xl">
              Become the person you choose to be.
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft">
              A 28-day journey into understanding yourself, changing
              your patterns and consciously building the future you want.
            </p>

            <Link
              href={checkoutLink}
              className="mt-10 inline-block border border-ink bg-ink px-10 py-5 text-xs uppercase tracking-[0.18em] text-cream transition hover:bg-transparent hover:text-ink"
            >
              Begin your transformation →
            </Link>

            <p className="mt-5 text-xs uppercase tracking-widest text-muted">
              28 days · 4 stages · A deeper understanding of yourself
            </p>
          </div>
        </Container>
      </section>

      <section className="border-t border-line">
        <Container className="py-24 md:py-32">
          <div className="max-w-2xl">
            <Eyebrow>The Experience</Eyebrow>

            <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl">
              Real growth begins with understanding.
            </h2>

            <p className="mt-6 leading-relaxed text-ink-soft">
              Lasting change is not about becoming someone else.
              It begins with understanding why you think, feel and
              behave the way you do — and learning how to move forward
              with intention.
            </p>
          </div>

          <div className="mt-16 grid gap-10 sm:grid-cols-2">
            {weeks.map((week) => (
              <article
                key={week.number}
                className="border-t border-line pt-6"
              >
                <p className="text-xs uppercase tracking-widest text-muted">
                  WEEK {week.number}
                </p>

                <h3 className="mt-5 font-serif text-2xl">
                  {week.title}
                </h3>

                <p className="mt-4 leading-relaxed text-ink-soft">
                  {week.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink text-cream">
        <Container className="py-24 text-center md:py-32">
          <Eyebrow>YOUR NEXT CHAPTER</Eyebrow>

          <h2 className="mx-auto mt-7 max-w-3xl font-serif text-4xl leading-tight sm:text-6xl">
            The person you want to become starts with the choices you make today.
          </h2>

          <Link
            href={checkoutLink}
            className="mt-10 inline-block border border-cream px-10 py-5 text-xs uppercase tracking-[0.18em] transition hover:bg-cream hover:text-ink"
          >
            Get started →
          </Link>
        </Container>
      </section>
    </main>
  );
}
