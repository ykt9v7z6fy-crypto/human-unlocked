
import { Container, Eyebrow } from "@/components/ui";
import { AuthForm } from "@/components/AuthForm";

export default function LoginPage() {
  return (
    <main>
      <Container className="pt-28 pb-24 sm:pt-36 md:pt-40">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Your personal journey</Eyebrow>

          <h1 className="mt-6 font-serif text-5xl leading-[0.95] tracking-[-0.03em] sm:text-6xl md:text-7xl">
            Become the person
            <br />
            you are capable of becoming.
          </h1>

          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-ink-soft">
            Create your personal space. Save your reflections, track your
            progress and build a deeper understanding of yourself.
          </p>
        </div>

        <AuthForm />
      </Container>
    </main>
  );
}
