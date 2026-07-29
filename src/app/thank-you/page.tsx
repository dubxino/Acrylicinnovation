import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Thank You",
  description: "Enquiry confirmation from Acrylic Innovations.",
  path: "/thank-you",
  index: false,
});

type ThankYouPageProps = {
  searchParams: Promise<{ ref?: string | string[] }>;
};

function getSafeReference(value: string | string[] | undefined) {
  const reference = Array.isArray(value) ? value[0] : value;

  if (!reference || !/^[A-Za-z0-9._-]{1,36}$/.test(reference)) {
    return null;
  }

  return reference;
}

export default async function ThankYouPage({
  searchParams,
}: ThankYouPageProps) {
  const { ref } = await searchParams;
  const reference = getSafeReference(ref);

  return (
    <section className="technical-grid flex min-h-[70svh] items-center border-b border-line bg-[#eef2ef] py-20">
      <Container>
        <div className="mx-auto max-w-3xl border border-line bg-white p-8 text-center shadow-xl shadow-neutral-900/5 sm:p-14">
          <span className="mx-auto flex size-14 items-center justify-center border border-accent/40 bg-accent-soft text-accent-strong">
            <Check aria-hidden="true" className="size-6" />
          </span>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-accent-strong">
            Enquiry received
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-neutral-950 sm:text-6xl">
            Thank you.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-neutral-600">
            Your project enquiry has been saved. Keep the reference below if
            you need to identify this submission later.
          </p>
          {reference ? (
            <div className="mx-auto mt-7 max-w-md border border-line bg-background px-5 py-4">
              <p className="text-xs uppercase tracking-[0.15em] text-neutral-500">
                Enquiry reference
              </p>
              <p className="mt-2 break-all font-mono text-sm font-semibold text-neutral-950">
                {reference}
              </p>
            </div>
          ) : (
            <p className="mx-auto mt-7 max-w-md text-sm text-neutral-500">
              No enquiry reference was included in this page address.
            </p>
          )}
          <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-neutral-500">
            This confirmation does not promise a specific response time.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              href="/services"
              className="inline-flex min-h-12 items-center gap-2 border border-neutral-950 bg-neutral-950 px-6 py-3 text-sm font-semibold text-white hover:border-accent hover:bg-accent"
            >
              Explore services
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-12 items-center border border-neutral-300 px-6 py-3 text-sm font-semibold text-neutral-950 hover:border-accent hover:text-accent-strong"
            >
              Return home
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
