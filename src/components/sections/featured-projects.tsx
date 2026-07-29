import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ImageReveal } from "@/components/animation/image-reveal";
import { Reveal } from "@/components/animation/reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animation/stagger";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const projectPlaceholders = [
  { category: "Acrylic Displays", code: "Project 01", tone: "bg-[#dbe8e5]" },
  { category: "Signage", code: "Project 02", tone: "bg-[#e8e5dc]" },
  { category: "Exhibitions", code: "Project 03", tone: "bg-[#dfe3e7]" },
];

export function FeaturedProjects() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <Container>
        <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Selected work"
            title="A gallery structure ready for real project stories."
            description="Project imagery and descriptions will be added only after client materials and publication approval are supplied."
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
          {projectPlaceholders.map((project) => (
            <StaggerItem key={project.code}>
              <article>
                <ImageReveal className="overflow-hidden" hoverScale={1.025}>
                  <div
                    className={`technical-grid relative aspect-[4/3] overflow-hidden border border-line ${project.tone}`}
                  >
                    <div className="absolute inset-[15%] border border-white/80 bg-white/25 backdrop-blur-[2px]" />
                    <div className="absolute bottom-[10%] right-[8%] h-[52%] w-[48%] border border-accent/50 bg-teal-100/30" />
                    <span className="absolute left-4 top-4 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-neutral-600">
                      Image placeholder
                    </span>
                  </div>
                </ImageReveal>
                <div className="flex items-start justify-between border-b border-line py-5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-neutral-500">
                      {project.category}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-neutral-950">
                      {project.code}
                    </h3>
                  </div>
                  <span className="text-xs text-neutral-500">
                    Pending content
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
