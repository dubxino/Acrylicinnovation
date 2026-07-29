import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { ImageReveal } from "@/components/animation/image-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animation/stagger";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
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
            <div className="technical-grid absolute inset-0 opacity-70" />
            <div className="absolute inset-x-[12%] bottom-[8%] top-[13%] border border-white/80 bg-white/25 backdrop-blur-[2px] acrylic-shadow" />
            <div className="absolute bottom-[15%] left-[4%] h-[58%] w-[52%] -skew-y-6 border border-accent/70 bg-teal-100/35 shadow-2xl backdrop-blur-sm" />
            <div className="absolute right-[4%] top-[7%] h-[60%] w-[45%] skew-y-6 border border-white/90 bg-white/35 shadow-xl backdrop-blur-sm" />
            <div className="absolute bottom-[10%] right-[10%] h-[29%] w-[58%] border border-neutral-900/25 bg-neutral-950/85" />
            <div className="absolute bottom-[17%] right-[17%] max-w-52 text-right text-sm font-medium uppercase leading-6 tracking-[0.15em] text-white">
              Form
              <span className="block text-teal-200">Function</span>
              Finish
            </div>
            <p className="absolute left-5 top-5 max-w-32 text-[0.65rem] font-semibold uppercase leading-5 tracking-[0.18em] text-neutral-700">
              Neutral visual placeholder
            </p>
            <div className="absolute bottom-5 left-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-800">
              Project imagery pending
              <ArrowDownRight aria-hidden="true" className="size-4" />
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
