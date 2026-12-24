
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, Eyebrow, TextLink } from "@/components/ui";
import { essays, getEssay, readingMinutes } from "@/lib/content";
import { ReflectionRoom } from "@/components/ReflectionRoom";
import { PracticeRoom } from "@/components/PracticeRoom";

export const instant = false;

type EssayPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return essays.map((essay) => ({ slug: essay.slug }));
}

export async function generateMetadata({
  params,
}: EssayPageProps): Promise<Metadata> {
  const { slug } = await params;
  const essay = getEssay(slug);

  if (!essay) return { title: "Journal" };

  return {
    title: essay.title,
    description: essay.dek,
  };
}

export default async function EssayPage({
  params,
}: EssayPageProps) {
  const { slug } = await params;
  const essay = getEssay(slug);

  if (!essay) notFound();

  const others = essays.filter((item) => item.slug !== essay.slug);

  return (
    <article>
      <Container className="pt-28 pb-20 sm:pt-36 md:pt-40">
        <div className="max-w-3xl">
          <Eyebrow>
            {essay.pillar} · {readingMinutes(essay.paragraphs)} min read
          </Eyebrow>

          <h1 className="mt-6 font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-balance sm:text-6xl md:text-7xl">
            {essay.title}
          </h1>

          <p className="mt-8 text-lg leading-relaxed text-ink-soft md:text-xl">
            {essay.dek}
          </p>
        </div>

        <div className="mt-16 max-w-3xl space-y-8">
          {essay.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="font-serif text-[1.35rem] leading-[1.55] tracking-[-0.015em] text-ink md:text-[1.6rem]"
            >
              {paragraph}
            </p>
          ))}
        </div>
        <ReflectionRoom slug={essay.slug} title={essay.title} />
                <PracticeRoom slug={essay.slug} />
        <div className="mt-16 grid max-w-3xl gap-8 border-t border-line pt-10 sm:grid-cols-3">
          <div>
            <Eyebrow>The room</Eyebrow>
            <div className="mt-4">
              <TextLink href={essay.pillarHref}>{essay.pillar}</TextLink>
            </div>
          </div>

          <div>
            <Eyebrow>The framework</Eyebrow>
            <div className="mt-4">
              <TextLink href="/blueprint">The Human Blueprint</TextLink>
            </div>
          </div>

          <div>
            <Eyebrow>Journal</Eyebrow>
            <div className="mt-4">
              <TextLink href="/journal">All essays</TextLink>
            </div>
          </div>
        </div>

        <div className="mt-16 max-w-3xl border-t border-line pt-10">
          <Eyebrow>Also in the journal</Eyebrow>

          <ul className="mt-6 space-y-4">
            {others.map((item) => (
              <li key={item.slug}>
                <TextLink href={`/journal/${item.slug}`}>
                  {item.title}
                </TextLink>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </article>
  );
}
