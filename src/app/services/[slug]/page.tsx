import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/animation/reveal";
import { ServiceSchema } from "@/components/seo/service-schema";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceIcon } from "@/components/ui/service-icon";
import { services } from "@/config/services";
import {
  getServiceVisual,
  portfolioVisuals,
} from "@/config/visual-assets";
import { getCmsContent } from "@/lib/cms/content";
import { createPageMetadata } from "@/lib/seo";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const content = await getCmsContent();
  const service = content.services.find((item) => item.slug === slug);

  if (!service) {
    return {};
  }

  return createPageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const content = await getCmsContent();
  const service = content.services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <ServiceSchema service={service} />
      <PageHero
        eyebrow="Service"
        title={service.title}
        description={service.shortDescription}
        canonicalPath={`/services/${service.slug}`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      >
        <ButtonLink href="/contact" className="mt-7">
          Request a Quote
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </ButtonLink>
      </PageHero>

      <section className="bg-white py-20 sm:py-28">
        <Container>
          <Reveal className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-20">
            <div>
              <span className="flex size-12 items-center justify-center border border-line bg-background text-accent-strong">
                <ServiceIcon id={service.icon} />
              </span>
              <h2 className="mt-8 text-3xl font-semibold tracking-[-0.04em] text-neutral-950 sm:text-5xl">
                Service overview
              </h2>
              <p className="mt-6 text-lg leading-9 text-neutral-600">
                {service.detailedDescription}
              </p>
              <p className="mt-6 border-l-2 border-accent pl-5 text-sm leading-7 text-neutral-500">
                This service description is draft content for client review.
                Materials, machinery, capacity, standards, warranties, and
                turnaround times are confirmed only for an approved project.
              </p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden border border-line bg-neutral-100">
              <Image
                src={getServiceVisual(service.slug).src}
                alt={getServiceVisual(service.slug).alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-line bg-background py-20 sm:py-24">
        <Container className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <SectionHeading
              eyebrow="Key capabilities"
              title="What this service can support."
            />
            <ul className="mt-9 space-y-4">
              {service.capabilities.map((capability) => (
                <li
                  key={capability}
                  className="flex gap-4 border-b border-line pb-4 text-neutral-700"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 size-5 shrink-0 text-accent"
                  />
                  {capability}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <SectionHeading
              eyebrow="Common applications"
              title="Where the work may be used."
            />
            <ul className="mt-9 grid gap-px border border-line bg-line sm:grid-cols-2">
              {service.applications.map((application, index) => (
                <li key={application} className="bg-white p-5">
                  <span className="text-xs text-accent">0{index + 1}</span>
                  <p className="mt-3 text-sm font-medium leading-6 text-neutral-800">
                    {application}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="bg-[#111514] py-20 text-white sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">
              Industries served
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
              Relevant commercial settings.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <ul className="border-t border-neutral-700">
              {service.industries.map((industry, index) => (
                <li
                  key={industry}
                  className="flex items-center justify-between border-b border-neutral-700 py-5"
                >
                  <span className="text-lg text-neutral-200">{industry}</span>
                  <span className="text-xs text-neutral-400">0{index + 1}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Representative visuals"
              title="See the service in a commercial setting."
              description="These concept visuals show the type of finish and presentation the service can support. Final project details are confirmed for each requirement."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioVisuals.map((visual, index) => (
              <Reveal key={visual.src} delay={(index + 1) * 0.05}>
                <div className="relative aspect-[4/3] overflow-hidden border border-line bg-neutral-100">
                  <Image
                    src={visual.src}
                    alt={visual.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-accent-soft/55 py-16 sm:py-20">
        <Container className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-strong">
              Discuss this service
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.04em] text-neutral-950 sm:text-4xl">
              Tell us how {service.title.toLowerCase()} fits your project.
            </h2>
          </div>
          <ButtonLink href="/contact" className="shrink-0">
            Request a Quote
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
