import { ButtonLink, Container, Eyebrow } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex flex-1 flex-col items-start justify-center py-40">
      <Eyebrow>404</Eyebrow>
      <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-[0.95] tracking-[-0.03em] sm:text-7xl">
        This page is not on the map.
      </h1>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
        The link may be old, or the page may never have existed. The studio is
        still where you left it.
      </p>
      <div className="mt-10">
        <ButtonLink href="/">Return home</ButtonLink>
      </div>
    </Container>
  );
}
