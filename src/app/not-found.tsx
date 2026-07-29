import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-neutral-600">
          404
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-5 max-w-xl text-lg text-neutral-600">
          The page may have moved or the address may be incorrect.
        </p>
        <ButtonLink href="/" className="mt-8">
          Return Home
        </ButtonLink>
      </Container>
    </section>
  );
}
