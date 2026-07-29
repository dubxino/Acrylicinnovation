import { Reveal } from "@/components/animation/reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animation/stagger";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const steps = [
  {
    title: "Share your requirement",
    text: "Tell us what you need, where it will be used, and the outcome you want to achieve.",
  },
  {
    title: "Shape the scope",
    text: "The service, application, dimensions, visual direction, and available project information are considered.",
  },
  {
    title: "Review and confirm",
    text: "The proposed scope can be reviewed before the project moves into fabrication.",
  },
  {
    title: "Fabrication and handover",
    text: "The confirmed work moves forward according to the agreed project requirements.",
  },
];

export function ProcessSection() {
  return (
    <section className="border-y border-line bg-white py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="How projects begin"
            title="A clear path from requirement to finished piece."
            description="Every project starts with the application. The final process and scope depend on the information supplied and the work required."
          />
        </Reveal>
        <StaggerContainer className="mt-14" stagger={0.07}>
          <ol className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="bg-white p-7 sm:p-8">
                <StaggerItem>
                  <span className="text-xs font-semibold text-accent">
                    0{index + 1}
                  </span>
                  <h3 className="mt-8 text-xl font-semibold tracking-tight text-neutral-950">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-neutral-600">
                    {step.text}
                  </p>
                </StaggerItem>
              </li>
            ))}
          </ol>
        </StaggerContainer>
      </Container>
    </section>
  );
}
