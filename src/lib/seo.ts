import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

const socialImage = {
  url: "/og.png",
  width: 1731,
  height: 909,
  alt: "Acrylic Innovations — Precision Fabrication. Innovative Acrylic Solutions.",
};

type PageMetadataOptions = {
  title: string;
  description: string;
  path: `/${string}` | "/";
  absoluteTitle?: boolean;
  index?: boolean;
};

export function createPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  index = true,
}: PageMetadataOptions): Metadata {
  const socialTitle = absoluteTitle
    ? title
    : `${title} | ${siteConfig.shortName} UAE`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
    },
    robots: {
      index,
      follow: index,
    },
    openGraph: {
      type: "website",
      locale: "en_AE",
      url: path,
      siteName: siteConfig.shortName,
      title: socialTitle,
      description,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [socialImage.url],
    },
  };
}
