import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ImageReveal } from "@/components/animation/image-reveal";
import { Reveal } from "@/components/animation/reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animation/stagger";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { getProjectVisual } from "@/config/visual-assets";
import type { CmsProject, SiteContent } from "@/lib/cms/schema";

export function FeaturedProjects({
  projects,
  content,
}: {
  projects: CmsProject[];
  content: SiteContent["home"];
}) {
  const featuredProjects = projects.slice(0, 3);

  return (
    <section className="bg-background py-20 sm:py-28">
      <Container>
        <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Selected work"
            title={content.projectsTitle}
            description={content.projectsDescription}
          />
          <Link
            href="/projects"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-neutral-950 underline decoration-neutral-300 underline-offset-4 hover:text-accent-strong hover:decoration-accent"
          >
            View project gallery
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </Reveal>
        <StaggerContainer className="mt-14 grid gap-6 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <StaggerItem key={project.id}>
              <article>
                <ImageReveal className="overflow-hidden" hoverScale={1.025}>
                  {project.imageUrl ? (
                    // Remote CMS images deliberately use a native image element.
                    // The admin accepts HTTPS URLs without requiring host config.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt || project.title}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  ) : (
                    <div className="relative aspect-[4/3] overflow-hidden border border-line bg-neutral-100">
                      <Image
                        src={getProjectVisual(project.category).src}
                        alt={
                          project.imageAlt ||
                          getProjectVisual(project.category).alt
                        }
                        fill
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                </ImageReveal>
                <div className="flex items-start justify-between border-b border-line py-5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-neutral-500">
                      {project.category}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-neutral-950">
                      {project.title}
                    </h3>
                  </div>
                  <span className="text-xs text-neutral-500">
                    {project.imageUrl ? "Published" : `Featured 0${index + 1}`}
                  </span>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
