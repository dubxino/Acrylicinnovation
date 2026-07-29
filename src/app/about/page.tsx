import { Check, Compass, Eye, Target } from "lucide-react";
import { Reveal } from "@/components/animation/reveal";
import { ContactCta } from "@/components/sections/contact-cta";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { VisualPlaceholder } from "@/components/ui/visual-placeholder";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About Acrylic Innovations",
  description:
    "Learn about Acrylic Innovations and its approach to acrylic fabrication, signage, displays, joinery, promotional items, and maintenance in the UAE.",
  path: "/about",
});

const industries = [
  "Retail",
  "Hospitality",
  "Corporate environments",
  "Commercial interiors",
  "Exhibitions and events",
  "Marketing and promotions",
];

const reasons = [
  "One service range covering acrylic displays, signage, exhibitions, joinery, promotional items, and maintenance.",
  "Project planning centered on the intended application and commercial setting.",
  "A UAE base for businesses and project teams operating in the local market.",
  "A clear commitment to using only confirmed requirements and approved project information.",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Ideas shaped for real commercial spaces."
        description="Acrylic Innovations Glass & Plastic Engraving LLC is a UAE-based company focused on custom displays, signage, exhibition solutions, formed acrylic, joinery, promotional items, and maintenance."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        canonicalPath="/about"
      />

      <section className="bg-white py-20 sm:py-28">
        <Container>
          <Reveal className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Company overview"
                title="A practical fabrication partner for presentation-led requirements."
              />
              <div className="mt-7 space-y-5 text-base leading-8 text-neutral-600">
                <p>
                  Our approved service scope brings together acrylic display
                  manufacturing, signage, exhibitions, bending and moulding,
                  joinery, promotional items, and maintenance.
                </p>
                <p>
                  The work is intended for commercial applications where
                  products, information, spaces, and brand elements need a clear
                  physical presence. Detailed history, facilities, and company
                  milestones will be added only after client confirmation.
                </p>
              </div>
            </div>
            <VisualPlaceholder
              label="Company and workshop image placeholder"
              className="aspect-[4/3]"
            />
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-line bg-background py-20 sm:py-24">
        <Container className="grid gap-px border border-line bg-line md:grid-cols-2">
          <Reveal className="bg-white p-8 sm:p-10">
            <Target aria-hidden="true" className="size-7 text-accent" strokeWidth={1.5} />
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-accent-strong">
              Draft for client approval
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-950">
              Mission
            </h2>
            <p className="mt-5 leading-8 text-neutral-600">
              To translate commercial requirements into considered acrylic,
              display, signage, joinery, and promotional solutions that fit
              their intended use and presentation.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="bg-white p-8 sm:p-10">
            <Eye aria-hidden="true" className="size-7 text-accent" strokeWidth={1.5} />
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-accent-strong">
              Draft for client approval
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-950">
              Vision
            </h2>
            <p className="mt-5 leading-8 text-neutral-600">
              To be a trusted UAE fabrication resource for businesses that
              value clear thinking, purposeful design, and coordinated
              commercial presentation.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-[#111514] py-20 text-white sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <Reveal>
            <Compass
              aria-hidden="true"
              className="size-8 text-teal-300"
              strokeWidth={1.4}
            />
            <h2 className="mt-8 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
              A manufacturing approach guided by the application.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-lg leading-8 text-neutral-300">
              The intended setting, use, scale, visual direction, and available
              project information shape the scope. Specific machinery,
              materials, tolerances, production capacity, and turnaround times
              are confirmed only for an approved requirement.
            </p>
            <div className="mt-10 border-l border-teal-300/40 pl-6">
              <h3 className="font-semibold text-white">Quality commitment</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-400">
                Clear requirements and an agreed scope provide the foundation
                for fit, function, and finish. No unsupported certification or
                warranty claims are made.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <Container className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <SectionHeading
              eyebrow="Industries served"
              title="Commercial contexts where presentation matters."
            />
            <ul className="mt-10 border-t border-line">
              {industries.map((industry, index) => (
                <li
                  key={industry}
                  className="flex items-center justify-between border-b border-line py-4"
                >
                  <span className="font-medium text-neutral-800">{industry}</span>
                  <span className="text-xs text-neutral-500">0{index + 1}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <SectionHeading
              eyebrow="Why Acrylic Innovations"
              title="A focused scope with room for custom requirements."
            />
            <ul className="mt-9 space-y-5">
              {reasons.map((reason) => (
                <li key={reason} className="flex gap-4 text-sm leading-7 text-neutral-600">
                  <span className="mt-1 flex size-6 shrink-0 items-center justify-center border border-accent/40 text-accent-strong">
                    <Check aria-hidden="true" className="size-3.5" />
                  </span>
                  {reason}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
