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
    url: "https://raykit.online/" + locale + path,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@type": "Organization", name: "Raykit", url: "https://raykit.online/" }
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
