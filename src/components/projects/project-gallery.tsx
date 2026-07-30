"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageReveal } from "@/components/animation/image-reveal";
import { getProjectVisual } from "@/config/visual-assets";
import {
  projectCategories,
  type CmsProject,
} from "@/lib/cms/schema";

type Filter = "All" | CmsProject["category"];

export function ProjectGallery({ projects }: { projects: CmsProject[] }) {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const filters: readonly Filter[] = ["All", ...projectCategories];

  return (
    <>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter projects by category"
      >
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
            className="min-h-11 border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:border-accent hover:text-accent-strong aria-pressed:border-neutral-950 aria-pressed:bg-neutral-950 aria-pressed:text-white"
          >
            {filter}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {activeFilter === "All"
          ? `Showing all ${projects.length} projects.`
          : `Showing projects in ${activeFilter}.`}
      </p>
      <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const isVisible =
            activeFilter === "All" || project.category === activeFilter;
          return (
            <article
              key={project.id}
              hidden={!isVisible}
              className="group"
            >
              <ImageReveal className="overflow-hidden" hoverScale={1.025}>
                {project.imageUrl ? (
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
              <div className="border-b border-line py-5">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-accent-strong">
                  {project.category}
                </p>
                <h2 className="mt-2 text-xl font-semibold text-neutral-950">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm text-neutral-500">
                  {project.description ||
                    "Project details pending client-supplied content."}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
