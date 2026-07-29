import { ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/animation/reveal";
import { Container } from "@/components/ui/container";

export function QualitySection() {
  return (
    <section className="bg-accent-soft/55 py-20 sm:py-24">
      <Container>
        <Reveal className="grid items-start gap-10 lg:grid-cols-[auto_1fr] lg:gap-14">
          <span className="flex size-16 items-center justify-center border border-accent/40 bg-white/50 text-accent-strong">
            <ShieldCheck aria-hidden="true" className="size-7" strokeWidth={1.5} />
          </span>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-strong">
                Quality commitment
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] text-neutral-950 sm:text-5xl">
                Thoughtful fabrication starts with a clearly defined purpose.
              </h2>
            </div>
            <p className="text-base leading-8 text-neutral-700 lg:pt-8">
              Our approach centers on understanding how each item needs to look,
              fit, and function. Specific materials, tolerances, warranties, and
              standards are confirmed only as part of an approved project scope.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
