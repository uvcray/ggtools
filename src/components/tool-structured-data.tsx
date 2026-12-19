import { SITE_NAME, absoluteSiteUrl } from "@/config/site";

type Props = { name: string; description: string; locale: string; path: string; category: string };

export function ToolStructuredData({ name, description, locale, path, category }: Props) {
  const data = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    applicationCategory: category,
    operatingSystem: "Any",
    isAccessibleForFree: true,
    inLanguage: locale,
    url: absoluteSiteUrl("/" + locale + path),
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@type": "Organization", name: SITE_NAME, url: absoluteSiteUrl("/") },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
