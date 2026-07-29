import type { BreadcrumbItem } from "@/components/ui/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/config/site";

type BreadcrumbSchemaProps = {
  items: readonly BreadcrumbItem[];
  canonicalPath: `/${string}` | "/";
};

export function BreadcrumbSchema({
  items,
  canonicalPath,
}: BreadcrumbSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: new URL(
        item.href ?? canonicalPath,
        siteConfig.url,
      ).toString(),
    })),
  };

  return <JsonLd data={schema} />;
}
