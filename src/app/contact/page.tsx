import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Reveal } from "@/components/animation/reveal";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact Acrylic Innovations",
  description:
    "Contact Acrylic Innovations to discuss an acrylic fabrication, signage, display, joinery, promotional item, or maintenance project.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Tell us what you need to create."
        description="Share the application, location, dimensions, visual direction, or other project information you already have. Confirmed contact options are shown below."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        canonicalPath="/contact"
      />

      <section className="bg-white py-20 sm:py-28">
        <Container className="grid gap-16 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-strong">
              Contact details
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-neutral-950">
              Acrylic Innovations
            </h2>
            <address className="mt-8 not-italic">
              <ul className="space-y-6 text-sm leading-7 text-neutral-600">
                <li className="flex gap-4">
                  <Mail aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent" />
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-neutral-500">
                      Email
                    </span>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="mt-1 block font-medium text-neutral-950 underline decoration-neutral-300 underline-offset-4"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent" />
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-neutral-500">
                      Location
                    </span>
                    <span className="mt-1 block font-medium text-neutral-950">
                      Dubai, United Arab Emirates
                    </span>
                    <span className="block text-neutral-500">
                      Full address pending confirmation
                    </span>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Phone aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent" />
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-neutral-500">
                      Phone
                    </span>
                    <span className="mt-1 block">Pending confirmation</span>
                  </div>
                </li>
                <li className="flex gap-4">
                  <MessageCircle
                    aria-hidden="true"
                    className="mt-1 size-5 shrink-0 text-accent"
                  />
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-neutral-500">
                      WhatsApp
                    </span>
                    <span className="mt-1 block">Pending confirmation</span>
                  </div>
                </li>
              </ul>
            </address>
            <div className="mt-10 border-t border-line pt-7">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-500">
                Operating hours
              </p>
              <p className="mt-2 text-sm text-neutral-600">
                Pending client confirmation
              </p>
            </div>
            <div
              className="technical-grid relative mt-10 aspect-[4/3] overflow-hidden border border-line bg-[#e2e7e4]"
              role="img"
              aria-label="Map placeholder. Full address pending confirmation."
            >
              <div className="absolute inset-6 flex items-center justify-center border border-white/80 bg-white/30">
                <div className="text-center">
                  <MapPin aria-hidden="true" className="mx-auto size-7 text-accent" />
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-700">
                    Map pending address
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="border border-line bg-background p-6 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-strong">
                Project enquiry
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-neutral-950">
                Discuss your project
              </h2>
              <p className="mt-4 mb-9 text-sm leading-7 text-neutral-600">
                Required fields are marked with an asterisk. File uploads are
                intentionally excluded from the first release.
              </p>
              <noscript>
                <p className="mb-6 border-l-2 border-accent bg-white px-4 py-3 text-sm leading-6 text-neutral-700">
                  The enquiry form requires JavaScript. You can still contact us
                  by email at{" "}
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="font-semibold text-neutral-950 underline underline-offset-4"
                  >
                    {siteConfig.contact.email}
                  </a>
                  .
                </p>
              </noscript>
              <EnquiryForm />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
