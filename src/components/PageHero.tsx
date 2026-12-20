import { Container, Eyebrow } from "./ui";

export function PageHero({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="border-b border-line">
      <Container className="grid gap-8 pt-28 pb-16 sm:pt-36 md:grid-cols-12 md:pb-24 md:pt-40">
        <div className="md:col-span-3">
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
        <div className="md:col-span-8">
          <h1 className="max-w-4xl font-serif text-[2.75rem] leading-[0.95] tracking-[-0.03em] text-balance sm:text-6xl md:text-7xl">
            {title}
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl">
            {lede}
          </p>
        </div>
      </Container>
    </header>
  );
}
