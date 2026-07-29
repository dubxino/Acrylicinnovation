import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animation/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function ContactCta() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <Container>
        <Reveal className="relative overflow-hidden border border-neutral-800 bg-[#151817] px-6 py-14 text-white sm:px-12 sm:py-16 lg:px-16">
          <div
            className="absolute -right-24 -top-24 size-72 rotate-12 border border-teal-300/20 bg-teal-300/[0.05]"
            aria-hidden="true"
          />
          <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">
                Start a conversation
              </p>
              <h2 className="mt-5 max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
                Have an acrylic, signage, display, or joinery requirement?
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-neutral-300">
                Share the project details you have, and we can begin by
                understanding the application and scope.
              </p>
            </div>
            <ButtonLink
              href="/contact"
              className="shrink-0 border-white bg-white !text-neutral-950 hover:border-teal-300 hover:bg-teal-300"
            >
              Request a Quote
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
