import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact HUMAN UNLOCKED for support, privacy and account enquiries.",
};

export default function ContactPage() {
  return (
    <article>
      <PageHero
        eyebrow="Contact"
        title="Let's connect."
        lede="Have a question about HUMAN UNLOCKED, your account or one of our programs? We're here to help."
      />

      <Container className="max-w-3xl space-y-12 py-16 md:py-24">
        <section className="border-t border-line pt-8">
          <h2 className="font-serif text-2xl text-ink">
            General enquiries
          </h2>

          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            For questions, feedback or support, please contact us by email.
          </p>

          <p className="mt-6">
            <a
              href="mailto:[YOUR BUSINESS EMAIL]"
              className="text-sm underline underline-offset-4 transition-colors hover:text-ink"
            >
              [YOUR BUSINESS EMAIL]
            </a>
          </p>
        </section>

        <section className="border-t border-line pt-8">
          <h2 className="font-serif text-2xl text-ink">
            Account and data deletion
          </h2>

          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            You may request the deletion of your HUMAN UNLOCKED account
            and associated personal information by contacting us using
            the email address above.
          </p>

          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            Please use the subject line "Account and Data Deletion Request".
            We may need to verify your identity before processing your request.
            Some information may need to be retained where required by law.
          </p>
        </section>

        <section className="border-t border-line pt-8">
          <h2 className="font-serif text-2xl text-ink">
            Privacy enquiries
          </h2>

          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            If you have questions about how your personal information is
            collected, used or stored, or wish to exercise your data
            protection rights, please contact us by email.
          </p>

          <p className="mt-4 text-sm text-muted">
            You can also read our{" "}
            <a href="/privacy" className="underline underline-offset-4">
              Privacy Policy
            </a>{" "}
            and{" "}
            <a href="/terms" className="underline underline-offset-4">
              Terms of Service
            </a>.
          </p>
        </section>
      </Container>
    </article>
  );
}