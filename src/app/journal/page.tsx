import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui";
import { essays, readingMinutes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Essays from Human Unlocked on insight, money, and the practice of potential.",
};

export default function JournalPage() {
  return (
    <article>
      <PageHero
        eyebrow="Journal"
        title="Writing for people who intend to use it."
        lede="Short essays from the three rooms of the studio. No borrowed statistics, and no performance of certainty."
      />
      <Container className="pb-24">
        <ol>
          {essays.map((essay, index) => (
            <li key={essay.slug} className="border-b border-line">
              <Link
                href={`/journal/${essay.slug}`}
                className="group grid gap-4 py-10 md:grid-cols-12 md:items-start md:gap-8 md:py-14"
              >
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted md:col-span-2">
                  0{index + 1}
                </span>
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-beige-deep md:col-span-3">
                  {essay.pillar}
                  <span className="mt-2 block text-muted">
                    {readingMinutes(essay.paragraphs)} min read
                  </span>
                </p>
                <div className="md:col-span-7">
                  <h2 className="font-serif text-4xl leading-tight tracking-[-0.03em] group-hover:italic md:text-5xl">
                    {essay.title}
                  </h2>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft">
                    {essay.dek}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </article>
  );
}
