import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/config/site";

const organizationId = `${siteConfig.url}/#organization`;
const localBusinessId = `${siteConfig.url}/#local-business`;

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": organizationId,
  name: siteConfig.name,
  alternateName: siteConfig.shortName,
  url: siteConfig.url,
  email: siteConfig.contact.email,
  description: siteConfig.description,
  areaServed: {
    "@type": "Country",
    name: siteConfig.contact.country,
  },
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": localBusinessId,
  name: siteConfig.name,
  alternateName: siteConfig.shortName,
  url: siteConfig.url,
  email: siteConfig.contact.email,
  description: siteConfig.description,
  image: `${siteConfig.url}/og.png`,
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.contact.city,
    addressCountry: siteConfig.contact.country,
  },
  areaServed: {
    "@type": "Country",
    name: siteConfig.contact.country,
  },
  parentOrganization: {
    "@id": organizationId,
  },
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  name: siteConfig.shortName,
  url: siteConfig.url,
  description: siteConfig.description,
  inLanguage: "en-AE",
  publisher: {
    "@id": organizationId,
  },
};

export function SiteStructuredData() {
  return (
    <>
      <JsonLd data={organization} />
      <JsonLd data={localBusiness} />
      <JsonLd data={website} />
    </>
  );
}
