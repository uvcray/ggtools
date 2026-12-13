export function pageMetadata(locale:string,path:string,title:string,description:string,locales:string[] = ["en","tr"]) {
  const canonical = `/${locale}${path}`;
  const indexable = locales.includes(locale);
  return {
    title, description,
    alternates: {
      canonical,
      languages: {
        ...Object.fromEntries(locales.map((code) => [code, `/${code}${path}`])),
        "x-default": `/en${path}`
      }
    },
    openGraph: { type: "website" as const, siteName: "ggtools", title, description, url: canonical, locale },
    twitter: { card: "summary" as const, title, description },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: true }
  };
}
