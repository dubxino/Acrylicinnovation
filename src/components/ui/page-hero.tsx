import type { ReactNode } from "react";
import { Reveal } from "@/components/animation/reveal";
import { BreadcrumbSchema } from "@/components/seo/breadcrumb-schema";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: readonly BreadcrumbItem[];
  canonicalPath?: `/${string}` | "/";
  children?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  canonicalPath,
  children,
}: PageHeroProps) {
  return (
    <>
      {breadcrumbs && canonicalPath ? (
        <BreadcrumbSchema items={breadcrumbs} canonicalPath={canonicalPath} />
      ) : null}
      <section className="relative overflow-hidden border-b border-line bg-[#f1f3ef]">
        <div
          className="technical-grid absolute inset-0 opacity-50"
          aria-hidden="true"
        />
        <Container className="relative py-16 sm:py-24">
          {breadcrumbs ? <Breadcrumbs items={breadcrumbs} /> : null}
          <Reveal className="mt-10 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-strong">
                {eyebrow}
              </p>
              <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-0.05em] text-neutral-950 sm:text-6xl lg:text-7xl">
                {title}
              </h1>
            </div>
            <div>
              <p className="max-w-xl text-lg leading-8 text-neutral-600">
                {description}
              </p>
              {children}
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
