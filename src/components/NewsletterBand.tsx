import { NewsletterForm } from "./NewsletterForm";
import { Container, Eyebrow } from "./ui";

export function NewsletterBand() {
  return (
    <section id="letter" className="scroll-mt-28 border-t border-line">
      <Container className="py-24 text-center md:py-36">
        <Eyebrow>The letter</Eyebrow>
        <h2 className="mx-auto mt-6 max-w-2xl font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-balance sm:text-6xl">
          Notes, occasionally. Never noise.
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-ink-soft md:text-lg">
          Writing on the mind, money, and the long work of becoming. No
          invented proof, and no schedule of transformation.
        </p>
        <div className="mt-12 text-left">
          <NewsletterForm />
        </div>
      </Container>
    </section>
  );
}
