import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animation/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const focusAreas = [
  "Commercial displays",
  "Brand environments",
  "Exhibition presentation",
  "Custom fabricated pieces",
];

export function CompanyIntro() {
  return (
    <section className="border-b border-line bg-white py-20 sm:py-28">
      <Container>
        <Reveal className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-strong">
              Acrylic Innovations
            </p>
            <p className="mt-5 max-w-sm text-sm leading-7 text-neutral-500">
              Glass &amp; Plastic Engraving LLC
              <span className="mt-1 block">Dubai, United Arab Emirates</span>
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.04em] text-neutral-950 sm:text-5xl">
              Built around the way your product, message, or space needs to
              perform.
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-neutral-600">
              We bring acrylic fabrication, engraving, signage, exhibition
              displays, joinery, promotional items, and maintenance together
              for commercial requirements across the UAE.
            </p>
            <ButtonLink href="/about" variant="text" className="mt-8">
              About Acrylic Innovations
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </ButtonLink>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <ul className="mt-16 grid border-y border-line sm:grid-cols-2 lg:grid-cols-4">
            {focusAreas.map((area, index) => (
              <li
                key={area}
                className="border-b border-line py-6 text-sm font-semibold text-neutral-800 last:border-b-0 sm:border-r sm:px-5 sm:first:pl-0 sm:[&:nth-child(2)]:border-r-0 lg:border-b-0 lg:[&:nth-child(2)]:border-r lg:last:border-r-0"
              >
                <span className="mb-3 block text-xs font-normal text-accent">
                  0{index + 1}
                </span>
                {area}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
