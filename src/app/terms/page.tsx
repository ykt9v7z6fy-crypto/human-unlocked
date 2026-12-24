import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Read the terms and conditions for using HUMAN UNLOCKED.",
};

export default function TermsPage() {
  return (
    <article>
      <PageHero
        eyebrow="Terms of Service"
        title="A clear foundation for growth."
        lede="These terms explain the basic conditions for using HUMAN UNLOCKED."
      />

      <Container className="max-w-3xl space-y-8 py-16 text-base leading-relaxed text-ink-soft md:py-24 md:text-lg">
        <section>
          <h2 className="mb-3 font-serif text-2xl text-ink">
            1. About HUMAN UNLOCKED
          </h2>
          <p>
            HUMAN UNLOCKED is a personal growth and learning platform
            designed to help users explore self-awareness, psychology,
            personal development, financial habits and goal setting.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-ink">
            2. Eligibility and Accounts
          </h2>
          <p>
            You must provide accurate information when creating an account.
            You are responsible for keeping your login credentials secure
            and for activity carried out through your account. You must be
            at least 18 years old to use paid services.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-ink">
            3. Educational Purpose
          </h2>
          <p>
            HUMAN UNLOCKED provides educational content and self-reflection
            exercises. The platform is not a substitute for professional
            medical, psychological, legal or financial advice. Assessments
            and recommendations are intended for personal reflection and
            are not clinical diagnoses.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-ink">
            4. Products and Payments
          </h2>
          <p>
            HUMAN UNLOCKED may offer free and paid digital products,
            subscriptions, programs and learning materials. Prices and
            product details will be displayed before purchase.
          </p>
          <p>
            Payments are processed through third-party payment providers.
            By making a purchase, you agree to the price and payment
            conditions presented at checkout.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-ink">
            5. Subscriptions and Cancellations
          </h2>
          <p>
            Premium subscriptions renew automatically according to the
            billing period selected at checkout unless cancelled before
            the next renewal date.
          </p>
          <p>
            When you cancel, your Premium access generally remains
            available until the end of the current paid billing period.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-ink">
            6. Digital Content
          </h2>
          <p>
            Digital products are provided electronically through the
            platform. Any applicable withdrawal rights and exceptions
            for digital content will be explained during checkout in
            accordance with applicable consumer protection laws.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-ink">
            7. Acceptable Use
          </h2>
          <p>
            You agree not to misuse the platform, interfere with its
            operation, attempt unauthorized access or copy, distribute
            or resell protected content without permission.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-ink">
            8. Intellectual Property
          </h2>
          <p>
            HUMAN UNLOCKED and its original content, branding, design
            and materials are protected by applicable intellectual
            property laws. Purchasing access does not transfer ownership
            of these materials.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-ink">
            9. Changes and Availability
          </h2>
          <p>
            We may update, improve or             modify the platform and its content. We will make reasonable
            efforts to maintain availability but cannot guarantee
            uninterrupted access.
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-serif text-2xl text-ink">
            10. Contact
          </h2>
          <p>
            If you have questions about these terms, please contact
            HUMAN UNLOCKED through the Contact page.
          </p>
        </section>

        <p className="text-sm">
          Last updated: December 24, 2026
        </p>
      </Container>
    </article>
  );
}