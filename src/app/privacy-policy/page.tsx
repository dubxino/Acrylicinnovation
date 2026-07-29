import { AlertCircle } from "lucide-react";
import { Reveal } from "@/components/animation/reveal";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy information for enquiries submitted to Acrylic Innovations.",
  path: "/privacy-policy",
});

const sections = [
  {
    title: "Information we collect",
    body: "The enquiry form collects your name, company name, email address, phone number, selected service, project location, project description, source page, and privacy-consent status. Technical anti-spam information may also be processed without retaining a raw IP address unnecessarily.",
  },
  {
    title: "Why we use it",
    body: "Enquiry information will be used to review your request, communicate with you about the project, maintain an enquiry record, protect the form from abuse, and send an acknowledgement that the enquiry was received.",
  },
  {
    title: "Service providers",
    body: "The enquiry workflow uses Appwrite for enquiry storage and processing. Resend is planned for email delivery when the notification function is enabled. These providers will process information only as required to support the enquiry workflow and subject to their applicable terms and safeguards.",
  },
  {
    title: "Retention",
    body: "The final retention period has not yet been approved. Enquiry information should be retained only for as long as it is reasonably needed for the enquiry, related business records, security, and applicable legal obligations.",
  },
  {
    title: "Security and sharing",
    body: "Reasonable technical and organizational safeguards will be used. Information should not be sold. It may be shared with approved service providers or where disclosure is required by law.",
  },
  {
    title: "Your privacy requests",
    body: `Questions or requests concerning enquiry information may be sent to ${siteConfig.contact.email}. Identity verification may be required before responding to a request.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="This draft explains the intended treatment of information submitted through the Acrylic Innovations website enquiry form."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
        canonicalPath="/privacy-policy"
      />

      <section className="bg-white py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
          <aside>
            <div className="border-l-2 border-amber-500 bg-amber-50 p-5">
              <AlertCircle
                aria-hidden="true"
                className="size-5 text-amber-700"
              />
              <p className="mt-3 text-sm font-semibold text-amber-950">
                Draft requiring business or legal approval
              </p>
              <p className="mt-2 text-sm leading-6 text-amber-900/75">
                The retention period, legal basis, controller details, and
                effective date must be confirmed before launch.
              </p>
            </div>
            <dl className="mt-8 border-t border-line text-sm">
              <div className="border-b border-line py-4">
                <dt className="text-neutral-500">Company</dt>
                <dd className="mt-1 font-medium text-neutral-900">
                  {siteConfig.name}
                </dd>
              </div>
              <div className="border-b border-line py-4">
                <dt className="text-neutral-500">Effective date</dt>
                <dd className="mt-1 font-medium text-neutral-900">
                  Pending approval
                </dd>
              </div>
            </dl>
          </aside>
          <Reveal>
            <div className="space-y-12">
              {sections.map((section, index) => (
                <section key={section.title} aria-labelledby={`policy-${index}`}>
                  <p className="text-xs font-semibold text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2
                    id={`policy-${index}`}
                    className="mt-3 text-2xl font-semibold tracking-tight text-neutral-950"
                  >
                    {section.title}
                  </h2>
                  <p className="mt-4 text-base leading-8 text-neutral-600">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
