import dynamic from "next/dynamic";
import { ContactCta } from "@/components/sections/contact-cta";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { getCmsContent } from "@/lib/cms/content";
import { createPageMetadata } from "@/lib/seo";

const ProjectGallery = dynamic(() =>
  import("@/components/projects/project-gallery").then(
    (module) => module.ProjectGallery,
  ),
);

export const metadata = createPageMetadata({
  title: "Acrylic Projects and Gallery",
  description:
    "Explore project categories for acrylic displays, signage, exhibitions, engraving, joinery, and promotional products.",
  path: "/projects",
});

export default async function ProjectsPage() {
  const content = await getCmsContent();

  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="A gallery ready for approved project work."
        description="The category structure is complete. Project names, photography, descriptions, and client details remain intentionally withheld until approved content is supplied."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
        canonicalPath="/projects"
      />
      <section className="bg-white py-16 sm:py-24">
        <Container>
          <ProjectGallery projects={content.projects} />
        </Container>
      </section>
      <ContactCta />
    </>
  );
}
