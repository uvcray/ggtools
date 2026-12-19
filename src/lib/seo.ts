import { SITE_NAME, SITE_URL } from "@/config/site";

const localeTags: Record<string, string> = { en: "en_US", tr: "tr_TR" };

export function pageMetadata(
  locale: string,
  path: string,
  title: string,
  description: string,
  locales: string[] = ["en", "tr"],
) {
  const canonical = "/" + locale + path;
  const indexable = locales.includes(locale);

  return {
    title,
    description,
    keywords: [title, "online tool", "browser-based tools", SITE_NAME],
    applicationName: SITE_NAME,
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: "utilities",
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical,
      languages: {
        ...Object.fromEntries(locales.map((code) => [code, "/" + code + path])),
        "x-default": "/en" + path,
      },
    },
    openGraph: {
      type: "website" as const,
      siteName: SITE_NAME,
      title,
      description,
      url: canonical,
      locale: localeTags[locale] || locale,
      alternateLocale: locales
        .filter((code) => code !== locale)
        .map((code) => localeTags[code] || code),
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: SITE_NAME + " browser-based tools",
        },
      ],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: ["/opengraph-image"],
    },
    robots: indexable
      ? {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, "max-image-preview": "large" as const },
        }
      : { index: false, follow: true },
  };
}
