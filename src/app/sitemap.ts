import type { MetadataRoute } from "next";
import { services } from "@/config/services";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/services",
    "/projects",
    "/contact",
    "/privacy-policy",
  ];
  const pages = routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.7,
  }));
  const servicePages = services.map(({ slug }) => ({
    url: `${siteConfig.url}/services/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...pages, ...servicePages];
}
