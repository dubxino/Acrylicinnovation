import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import {
  generateMetadata,
  generateStaticParams,
} from "@/app/services/[slug]/page";
import { getServiceBySlug, services } from "@/config/services";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

describe("SEO helpers and metadata routes", () => {
  it("builds canonical, social, and no-index metadata consistently", () => {
    const metadata = createPageMetadata({
      title: "Contact",
      description: "Contact Acrylic Innovations.",
      path: "/contact",
      index: false,
    });

    expect(metadata.alternates).toEqual({ canonical: "/contact" });
    expect(metadata.robots).toEqual({ index: false, follow: false });
    expect(metadata.openGraph).toMatchObject({
      type: "website",
      url: "/contact",
      title: "Contact | Acrylic Innovations UAE",
    });
    expect(metadata.twitter).toMatchObject({
      card: "summary_large_image",
    });
  });

  it("generates one unique, URL-safe static route for every service", () => {
    const params = generateStaticParams();
    const slugs = params.map(({ slug }) => slug);

    expect(slugs).toHaveLength(services.length);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs.every((slug) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))).toBe(
      true,
    );
    expect(slugs.every((slug) => getServiceBySlug(slug))).toBe(true);
  });

  it("generates service metadata and safely handles an unknown slug", async () => {
    const service = services[0];
    const metadata = await generateMetadata({
      params: Promise.resolve({ slug: service.slug }),
    });
    const missing = await generateMetadata({
      params: Promise.resolve({ slug: "missing-service" }),
    });

    expect(metadata.title).toBe(service.seoTitle);
    expect(metadata.alternates).toEqual({
      canonical: `/services/${service.slug}`,
    });
    expect(missing).toEqual({});
  });

  it("includes public pages in the sitemap and excludes private routes", () => {
    const urls = sitemap().map(({ url }) => url);

    expect(urls).toContain(siteConfig.url);
    for (const service of services) {
      expect(urls).toContain(`${siteConfig.url}/services/${service.slug}`);
    }
    expect(urls.some((url) => url.includes("/thank-you"))).toBe(false);
    expect(urls.some((url) => url.includes("/api/"))).toBe(false);
  });

  it("keeps thank-you and API routes out of search results", () => {
    expect(robots()).toEqual({
      rules: {
        userAgent: "*",
        allow: "/",
        disallow: ["/thank-you", "/api/"],
      },
      sitemap: `${siteConfig.url}/sitemap.xml`,
      host: siteConfig.url,
    });
  });
});
