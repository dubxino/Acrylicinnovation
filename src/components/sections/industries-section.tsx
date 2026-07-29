import { Reveal } from "@/components/animation/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const industries = [
  "Retail",
  "Hospitality",
  "Corporate environments",
  "Commercial interiors",
  "Exhibitions and events",
  "Marketing and promotions",
];

export function IndustriesSection() {
  return (
    <section className="border-b border-line bg-white py-20 sm:py-28">
      <Container>
        <Reveal className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <SectionHeading
            eyebrow="Industries"
            title="Made for spaces where presentation matters."
            description="Our service range is structured for commercial teams, designers, marketers, and project partners across a range of customer-facing environments."
          />
          <ol className="border-t border-line">
            {industries.map((industry, index) => (
              <li
                key={industry}
                className="group flex items-center justify-between border-b border-line py-5"
              >
                <span className="text-lg font-medium text-neutral-800 transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
                  {industry}
                </span>
                <span className="text-xs text-neutral-500">0{index + 1}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}
