import type { SiteConfig, SiteUrl } from "@/types/site";

const productionSiteUrl = "https://www.acrylicinnovations.com";

export function resolveSiteUrl(
  value = process.env.NEXT_PUBLIC_SITE_URL,
  environment = process.env.NODE_ENV,
): SiteUrl {
  const candidate =
    value?.trim() ||
    (environment === "development"
      ? "http://localhost:3000"
      : productionSiteUrl);

  let url: URL;

  try {
    url = new URL(candidate);
  } catch {
    throw new Error("NEXT_PUBLIC_SITE_URL must be an absolute URL.");
  }

  const isLocal =
    url.hostname === "localhost" || url.hostname === "127.0.0.1";

  if (url.pathname !== "/" || url.search || url.hash) {
    throw new Error("NEXT_PUBLIC_SITE_URL must not include a path or query.");
  }

  if (!isLocal && url.protocol !== "https:") {
    throw new Error("NEXT_PUBLIC_SITE_URL must use HTTPS.");
  }

  if (environment !== "development" && isLocal) {
    return productionSiteUrl;
  }

  return url.origin as SiteUrl;
}

/**
 * Empty strings are intentional placeholders for details the client has not
 * supplied. Components must hide actions that depend on an empty value.
 */
export const siteConfig = {
  name: "Acrylic Innovations Glass & Plastic Engraving LLC",
  shortName: "Acrylic Innovations",
  description:
    "UAE-based acrylic fabrication, engraving, signage, display, joinery, promotional items, and maintenance company.",
  url: resolveSiteUrl(),
  logo: {
    enabled: false,
    src: "/brand/logo.svg",
    alt: "Acrylic Innovations logo",
    width: 188,
    height: 40,
  },
  contact: {
    email: "info@acrylicinnovations.com",
    phone: "",
    whatsapp: "",
    address: "",
    city: "Dubai",
    country: "United Arab Emirates",
  },
  social: {
    instagram: "",
    linkedin: "",
    facebook: "",
  },
} as const satisfies SiteConfig;
