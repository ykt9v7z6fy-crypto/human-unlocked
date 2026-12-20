import type { Metadata } from "next";
import { NewsletterForm } from "@/components/NewsletterForm";
import { PageHero } from "@/components/PageHero";
import { Container, Eyebrow } from "@/components/ui";
import { channels } from "@/lib/content";

export const metadata: Metadata = {
  title: "The Letter",
  description:
    "The Human Unlocked letter is a visual preview. Social channels are not open yet.",
};

export default function ConnectPage() {
  return (
    <article>
      <PageHero
        eyebrow="The letter"
        title="A quieter way to follow the work."
        lede="Occasional notes on the mind, money, and potential. The form below is a preview of that letter. It does not send or store what you type."
      />
      <section className="border-b border-line">
        <Container className="grid gap-10 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-4">
            <Eyebrow>Preview</Eyebrow>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <NewsletterForm id="connect-email" />
          </div>
        </Container>
      </section>
      <section id="channels" className="scroll-mt-28">
        <Container className="py-16 md:py-24">
          <Eyebrow>Channels</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl tracking-[-0.03em] md:text-5xl">
            Public channels are not open yet.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft">
            The names below are here so every link in the footer has a real
            destination. They are not profiles, and they do not imply an
            audience.
          </p>
          <ul className="mt-12">
            {channels.map((channel) => (
              <li
                key={channel.id}
                id={channel.id}
                className="scroll-mt-28 grid gap-3 border-t border-line py-8 md:grid-cols-12"
              >
                <h3 className="font-serif text-3xl tracking-[-0.03em] md:col-span-4">
                  {channel.name}
                </h3>
                <p className="text-base leading-relaxed text-ink-soft md:col-span-7">
                  {channel.note}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </article>
  );
}
