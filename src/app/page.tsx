import { createPageMetadata } from "@/lib/seo";
import { CapabilitiesSection } from "@/components/sections/capabilities-section";
import { CompanyIntro } from "@/components/sections/company-intro";
import { ContactCta } from "@/components/sections/contact-cta";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { HeroSection } from "@/components/sections/hero-section";
import { IndustriesSection } from "@/components/sections/industries-section";
import { ProcessSection } from "@/components/sections/process-section";
import { QualitySection } from "@/components/sections/quality-section";
import { ServicesGrid } from "@/components/sections/services-grid";
import { getCmsContent } from "@/lib/cms/content";

export const metadata = createPageMetadata({
  title: "Acrylic Fabrication, Signage & Engraving UAE | Acrylic Innovations",
  description:
    "Custom acrylic fabrication, displays, signage, engraving, exhibition solutions, joinery, promotional items, and maintenance for commercial projects in the UAE.",
  path: "/",
  absoluteTitle: true,
});

export default async function Home() {
  const content = await getCmsContent();

  return (
    <>
      <HeroSection content={content.home} />
      <CompanyIntro home={content.home} general={content.general} />
      <ServicesGrid services={content.services} content={content.home} />
      <CapabilitiesSection />
      <IndustriesSection />
      <FeaturedProjects projects={content.projects} content={content.home} />
      <ProcessSection />
      <QualitySection />
      <ContactCta />
    </>
  );
}
