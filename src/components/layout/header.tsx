import Link from "next/link";
import { FadeIn } from "@/components/animation/fade-in";
import { Container } from "@/components/ui/container";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { SiteLogo } from "@/components/layout/site-logo";
import { mainNavigation } from "@/config/navigation";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/90 bg-white/95 backdrop-blur-md">
      <Container className="relative flex min-h-20 items-center justify-between gap-6">
        <FadeIn
          y={0}
          duration={0.38}
          className="flex w-full items-center justify-between gap-6"
        >
          <SiteLogo />
          <nav aria-label="Primary navigation" className="hidden md:block">
            <ul className="flex items-center justify-end gap-7 text-sm font-medium text-neutral-700">
              {mainNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="border-b border-transparent py-2 transition-colors hover:border-accent hover:text-neutral-950"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center border border-neutral-950 bg-neutral-950 px-5 font-semibold text-white transition-colors hover:border-accent hover:bg-accent"
                >
                  Request a Quote
                </Link>
              </li>
            </ul>
          </nav>
          <MobileNavigation />
        </FadeIn>
      </Container>
    </header>
  );
}
