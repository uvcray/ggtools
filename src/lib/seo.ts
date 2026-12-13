export function pageMetadata(locale:string,path:string,title:string,description:string,locales:string[] = ["en","tr","ru"]) {
  const canonical = `/${locale}${path}`;
  const indexable = locales.includes(locale);
  return {
    title, description,
    metadataBase: new URL("https://gunestools.vercel.app"),
    alternates: {
      canonical,
      languages: {
        ...Object.fromEntries(locales.map((code) => [code, `/${code}${path}`])),
        "x-default": `/en${path}`
      }
    },
    openGraph: { type: "website" as const, siteName: "ggtools", title, description, url: canonical, locale, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "ggtools browser-based tools" }] },
    twitter: { card: "summary_large_image" as const, title, description, images: ["/opengraph-image"] },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: true }
  };
}
