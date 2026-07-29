import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/config/site";
import type { CmsService } from "@/lib/cms/schema";

export function ServiceSchema({ service }: { service: CmsService }) {
  const url = `${siteConfig.url}/services/${service.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}/#service`,
    name: service.title,
    serviceType: service.title,
    description: service.seoDescription,
    provider: {
      "@id": `${siteConfig.url}/#organization`,
    },
    areaServed: {
      "@type": "Country",
      name: siteConfig.contact.country,
    },
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };

  return <JsonLd data={schema} />;
}
