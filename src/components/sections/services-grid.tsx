import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/animation/reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animation/stagger";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceIcon } from "@/components/ui/service-icon";
import { services } from "@/config/services";

export function ServicesGrid() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <Container>
        <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="What we make"
            title="Specialist services for ideas that need a physical form."
            description="From a single branded piece to a coordinated commercial display requirement, choose the service that best fits your project."
          />
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-neutral-950 underline decoration-neutral-300 underline-offset-4 hover:text-accent-strong hover:decoration-accent"
          >
            View all services
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </Reveal>
        <StaggerContainer className="mt-14" stagger={0.055}>
          <ul className="grid border-l border-t border-line md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <li key={service.slug} className="border-b border-r border-line">
                <StaggerItem className="h-full">
                  <Link
                    href={`/services/${service.slug}`}
                    className="group flex h-full min-h-72 flex-col bg-white p-7 transition-colors hover:bg-accent-soft/60 sm:p-8"
                  >
                    <div className="flex items-start justify-between">
                      <span className="flex size-12 items-center justify-center border border-line bg-background text-accent-strong transition-colors group-hover:border-accent">
                        <ServiceIcon id={service.icon} />
                      </span>
                      <span className="text-xs text-neutral-500">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-10 text-xl font-semibold tracking-tight text-neutral-950">
                      {service.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-neutral-600">
                      {service.shortDescription}
                    </p>
                    <span className="mt-auto flex items-center gap-2 pt-8 text-sm font-semibold text-neutral-950 group-hover:text-accent-strong">
                      Explore service
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                      />
                    </span>
                  </Link>
                </StaggerItem>
              </li>
            ))}
          </ul>
        </StaggerContainer>
      </Container>
    </section>
  );
}
