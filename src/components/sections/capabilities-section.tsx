import { Check } from "lucide-react";
import { Reveal } from "@/components/animation/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const capabilities = [
  {
    title: "Product presentation",
    text: "Display formats that organize and present products or information clearly.",
  },
  {
    title: "Branded environments",
    text: "Signage, counters, fixtures, and display elements shaped around a visual identity.",
  },
  {
    title: "Custom forms",
    text: "Flat, curved, moulded, engraved, and coordinated components for specific applications.",
  },
  {
    title: "Ongoing support",
    text: "Maintenance planning for relevant displays, signs, and commercial installations.",
  },
];

export function CapabilitiesSection() {
  return (
    <section className="relative overflow-hidden bg-[#111514] py-20 text-white sm:py-28">
      <div
        className="absolute -right-32 top-0 size-[32rem] border border-teal-300/10 bg-teal-300/[0.03] rotate-12"
        aria-hidden="true"
      />
      <Container className="relative grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <Reveal>
          <SectionHeading
            eyebrow="Capabilities"
            title="A coordinated approach to commercial fabrication."
            description="Different project elements can be considered together, helping the finished result feel consistent in use, form, and presentation."
            tone="dark"
          />
        </Reveal>
        <div className="border-t border-neutral-700">
          {capabilities.map((capability, index) => (
            <Reveal key={capability.title} delay={index * 0.06}>
              <article className="grid gap-4 border-b border-neutral-700 py-7 sm:grid-cols-[auto_1fr] sm:gap-6">
                <span className="flex size-9 items-center justify-center border border-teal-300/40 text-teal-300">
                  <Check aria-hidden="true" className="size-4" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {capability.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-neutral-400">
                    {capability.text}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
