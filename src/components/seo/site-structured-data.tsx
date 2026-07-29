import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/config/site";
import type { SiteContent } from "@/lib/cms/schema";

const organizationId = `${siteConfig.url}/#organization`;
const localBusinessId = `${siteConfig.url}/#local-business`;

export function SiteStructuredData({
  general,
}: {
  general: SiteContent["general"];
}) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: general.companyName,
    alternateName: general.shortName,
    url: siteConfig.url,
    email: general.email,
    description: general.description,
    areaServed: {
      "@type": "Country",
      name: general.country,
    },
  };

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": localBusinessId,
    name: general.companyName,
    alternateName: general.shortName,
    url: siteConfig.url,
    email: general.email,
    telephone: general.phone || undefined,
    description: general.description,
    image: `${siteConfig.url}/og.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: general.address || undefined,
      addressLocality: general.city,
      addressCountry: general.country,
    },
    areaServed: {
      "@type": "Country",
      name: general.country,
    },
    parentOrganization: {
      "@id": organizationId,
    },
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: general.shortName,
    url: siteConfig.url,
    description: general.description,
    inLanguage: "en-AE",
    publisher: {
      "@id": organizationId,
    },
  };

  return (
    <>
      <JsonLd data={organization} />
      <JsonLd data={localBusiness} />
      <JsonLd data={website} />
    </>
  );
}
