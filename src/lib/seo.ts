const localeTags: Record<string,string> = { en: "en_US", tr: "tr_TR", ru: "ru_RU" };

export function pageMetadata(locale:string,path:string,title:string,description:string,locales:string[] = ["en","tr","ru"]) {
  const canonical = "/" + locale + path;
  const indexable = locales.includes(locale);
  return {
    title,
    description,
    keywords: [title, "online tool", "browser-based tools", "Raykit"],
    applicationName: "Raykit",
    creator: "Raykit",
    publisher: "Raykit",
    category: "utilities",
    metadataBase: new URL("https://raykit.online"),
    alternates: {
      canonical,
      languages: {
        ...Object.fromEntries(locales.map((code) => [code, "/" + code + path])),
        "x-default": "/en" + path
      }
    },
    openGraph: {
      type: "website" as const,
      siteName: "Raykit",
      title,
      description,
      url: canonical,
      locale: localeTags[locale] || locale,
      alternateLocale: locales.filter((code) => code !== locale).map((code) => localeTags[code] || code),
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Raykit browser-based tools" }]
    },
    twitter: { card: "summary_large_image" as const, title, description, images: ["/opengraph-image"] },
    robots: indexable ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" as const } } : { index: false, follow: true }
  };
}
