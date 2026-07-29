import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SiteLogo } from "@/components/layout/site-logo";
import { Container } from "@/components/ui/container";
import { footerNavigationGroups } from "@/config/navigation";
import type { SiteContent } from "@/lib/cms/schema";

export function Footer({ general }: { general: SiteContent["general"] }) {
  return (
    <footer className="border-t border-neutral-800 bg-[#111514] py-12 text-white sm:py-16">
      <Container className="grid gap-12 lg:grid-cols-[1.35fr_2fr]">
        <div>
          <SiteLogo inverse />
          <p className="mt-6 max-w-md text-sm leading-7 text-neutral-400">
            {general.description}
          </p>
          <Link
            href="/contact"
            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-neutral-600 underline-offset-4 hover:decoration-teal-300"
          >
            Discuss your project
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <nav
          aria-label="Footer navigation"
          className="grid gap-8 sm:grid-cols-3"
        >
          {footerNavigationGroups.map((group) => (
            <div key={group.title}>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">
                {group.title}
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-neutral-300">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="border-t border-neutral-800 pt-6 text-xs leading-6 text-neutral-400 lg:col-span-2 lg:flex lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} {general.companyName}
          </p>
          <p>
            {general.city}, {general.country}
          </p>
        </div>
      </Container>
    </footer>
  );
}
