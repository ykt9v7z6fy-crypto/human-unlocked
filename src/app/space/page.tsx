import { Container, Eyebrow } from "@/components/ui";
import { MySpace } from "@/components/MySpace";
import { AuthGuard } from "@/components/AuthGuard";

export default function SpacePage() {
  return (
    <AuthGuard>
    <main>
      <Container className="pt-28 pb-24 sm:pt-36 md:pt-40">
        <div className="max-w-3xl">
          <Eyebrow>Your personal space</Eyebrow>

          <h1 className="mt-6 font-serif text-5xl leading-[0.95] tracking-[-0.03em] sm:text-6xl md:text-7xl">
            A space to
            <br />
            become yourself.
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft">
            Your growth is personal. This is where your intentions, goals and
            reflections come together.
          </p>
        </div>

        <MySpace />
      </Container>
    </main>
    </AuthGuard>
  );
}