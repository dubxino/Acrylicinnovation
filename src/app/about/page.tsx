import { Check, Compass, Eye, Target } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/animation/reveal";
import { ContactCta } from "@/components/sections/contact-cta";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutVisual } from "@/config/visual-assets";
import { getCmsContent } from "@/lib/cms/content";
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

export default async function AboutPage() {
  const content = await getCmsContent();

  return (
    <>
      <PageHero
        eyebrow="About us"
        title={content.about.heroTitle}
        description={content.about.heroDescription}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        canonicalPath="/about"
      />

      <section className="bg-white py-20 sm:py-28">
        <Container>
          <Reveal className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Company overview"
                title={content.about.overviewTitle}
              />
              <div className="mt-7 space-y-5 text-base leading-8 text-neutral-600">
                {content.about.overviewParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden border border-line bg-neutral-100">
              <Image
                src={aboutVisual.src}
                alt={aboutVisual.alt}
                fill
                sizes="(min-width: 1024px) 43vw, 100vw"
                className="object-cover"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-neutral-950/45 to-transparent"
                aria-hidden="true"
              />
              <span className="absolute bottom-5 left-5 border border-white/40 bg-neutral-950/35 px-3 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                Workshop quality review
              </span>
            </div>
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
              {content.about.mission}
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
              {content.about.vision}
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
