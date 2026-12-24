import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how HUMAN UNLOCKED handles personal information and protects your privacy.",
};

export default function PrivacyPage() {
  return (
    <article>
      <PageHero
        eyebrow="Privacy"
        title="Your privacy matters."
        lede="This policy explains how HUMAN UNLOCKED collects, uses and protects your personal information."
      />

      <Container className="max-w-3xl space-y-8 py-16 text-base leading-relaxed text-ink-soft md:py-24 md:text-lg">
        <section>
          <h2 className="mb-3 font-serif text-2xl text-ink">
            1. Information We Collect
          </h2>
          <p>
            When you create an account or use HUMAN UNLOCKED, we may collect
            information such as your email address, account information,
            learning goals, progress, reflections, journal entries and
            responses to exercises or assessments.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-ink">
            2. How We Use Your Information
          </h2>
          <p>
            We use your information to provide and operate the platform,
            maintain your account, save your progress, personalize your
            learning experience and improve our services.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-ink">
            3. Data Storage and Security
          </h2>
          <p>
            Account information and user-generated content are stored using
            Supabase, our database and authentication provider. We use
            appropriate technical and organizational measures designed to
            protect personal information.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-ink">
            4. Payments
          </h2>
          <p>
            If you purchase a product or subscription, payment processing
            will be handled by Stripe. Payment information is processed
            according to Stripe's privacy policy. HUMAN UNLOCKED does not
            intend to store full payment card details.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-ink">
            5. Sharing Information
          </h2>
          <p>
            We do not sell your personal information. We may share information
            with service providers when necessary to operate the platform,
            provide authentication, store data or process payments.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-ink">
            6. Your Rights
          </h2>
          <p>
            Depending on your location and applicable data protection laws,
            you may have the right to access, correct, delete or restrict the
            processing of your personal information. You may also have the
            right to request a copy of your information or withdraw consent
            where applicable.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-ink">
            7. Data Retention
          </h2>
          <p>
            We retain personal information for as long as necessary to
            provide the service, meet legal obligations and resolve disputes.
            You may request deletion of your account and associated personal
            information, subject to applicable legal requirements.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-ink">
            8. Contact
          </h2>
          <p>
            For questions about this Privacy Policy or your personal
            information, contact us at [YOUR BUSINESS EMAIL].
          </p>
        </section>

        <p className="border-t border-beige-deep pt-6 text-sm">
          Last updated: December 2026.
        </p>
      </Container>
    </article>
  );
}