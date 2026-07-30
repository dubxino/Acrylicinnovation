import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { ImageReveal } from "@/components/animation/image-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animation/stagger";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { heroVisual } from "@/config/visual-assets";
import type { SiteContent } from "@/lib/cms/schema";

export function HeroSection({
  content,
}: {
  content: SiteContent["home"];
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-[#f3f4f0]">
      <div className="technical-grid absolute inset-0 opacity-55" aria-hidden="true" />
      <Container className="relative grid min-h-[calc(100svh-5rem)] items-center gap-14 py-16 lg:grid-cols-[1.08fr_0.92fr] lg:py-20">
        <StaggerContainer trigger="mount" stagger={0.08}>
          <StaggerItem>
            <p className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent-strong">
              <span className="h-px w-9 bg-accent" aria-hidden="true" />
              {content.eyebrow}
            </p>
          </StaggerItem>
          <StaggerItem>
            <h1 className="max-w-4xl text-[clamp(3rem,7vw,6.8rem)] font-semibold leading-[0.92] tracking-[-0.06em] text-neutral-950">
              {content.headlineStart}
              <span className="block text-accent">
                {content.headlineAccent}
              </span>
              {content.headlineEnd}
            </h1>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-8 max-w-xl text-lg leading-8 text-neutral-600 sm:text-xl">
              {content.description}
            </p>
          </StaggerItem>
          <StaggerItem>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/services">
                Explore Our Services
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Request a Quote
              </ButtonLink>
            </div>
          </StaggerItem>
        </StaggerContainer>

        <ImageReveal
          trigger="mount"
          delay={0.12}
          className="relative mx-auto w-full max-w-xl lg:max-w-none"
        >
          <div className="relative aspect-[4/4.45] overflow-hidden border border-neutral-300 bg-[#d9e3e0]">
            <Image
              src={heroVisual.src}
              alt={heroVisual.alt}
              fill
              priority
              sizes="(min-width: 1024px) 42vw, (min-width: 640px) 70vw, 100vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-neutral-950/65 via-transparent to-white/5"
              aria-hidden="true"
            />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white">
              <p className="max-w-48 text-xs font-semibold uppercase leading-5 tracking-[0.17em]">
                Precision fabrication
                <span className="block text-teal-200">Made for real spaces</span>
              </p>
              <span className="border border-white/45 bg-neutral-950/35 px-3 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.15em] backdrop-blur-sm">
                Acrylic Innovations
              </span>
            </div>
          </div>
          <div
            className="absolute -bottom-6 -left-4 h-24 w-24 border border-accent/50 bg-accent-soft/60 backdrop-blur-md sm:-left-7 sm:h-32 sm:w-32"
            aria-hidden="true"
          />
        </ImageReveal>
      </Container>
    </section>
  );
}
