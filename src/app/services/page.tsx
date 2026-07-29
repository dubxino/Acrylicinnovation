import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/animation/reveal";
import { ContactCta } from "@/components/sections/contact-cta";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { ServiceIcon } from "@/components/ui/service-icon";
import { getCmsContent } from "@/lib/cms/content";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Acrylic Fabrication Services",
  description:
    "Explore acrylic displays, signage, exhibition stands, acrylic bending and moulding, joinery, promotional items, and maintenance services in the UAE.",
  path: "/services",
});

export default async function ServicesPage() {
  const { services } = await getCmsContent();

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Fabrication services shaped around commercial applications."
        description="Explore seven focused service areas for presenting products, communicating brands, shaping commercial spaces, and maintaining relevant installations."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        canonicalPath="/services"
      />

      <section className="bg-white py-20 sm:py-28">
        <Container>
          <ol className="border-l border-t border-line">
            {services.map((service, index) => (
              <li key={service.slug} className="border-b border-r border-line">
                <Reveal>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group grid gap-8 p-7 transition-colors hover:bg-accent-soft/45 sm:p-10 lg:grid-cols-[auto_0.85fr_1.15fr_auto] lg:items-start"
                  >
                    <span className="text-xs text-neutral-500">
                      0{index + 1}
                    </span>
                    <div>
                      <span className="flex size-12 items-center justify-center border border-line bg-background text-accent-strong group-hover:border-accent">
                        <ServiceIcon id={service.icon} />
                      </span>
                      <h2 className="mt-6 text-2xl font-semibold tracking-tight text-neutral-950">
                        {service.title}
                      </h2>
                    </div>
                    <p className="max-w-2xl text-base leading-8 text-neutral-600">
                      {service.detailedDescription}
                    </p>
                    <span className="flex items-center gap-2 text-sm font-semibold text-neutral-950 group-hover:text-accent-strong">
                      Explore
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
