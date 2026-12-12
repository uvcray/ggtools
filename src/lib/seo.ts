export const SITE_URL = "https://gunestools.vercel.app";
export function pageMetadata(locale:string,path:string,title:string,description:string,locales:string[] = ["en","tr"]) {
  const canonical = `/${locale}${path}`;
  const indexable = locale === "en" || locale === "tr";
  return {
    title, description,
    alternates: {
      canonical,
      languages: {
        ...Object.fromEntries(locales.map((code) => [code, `/${code}${path}`])),
        "x-default": `/en${path}`
      }
    },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: true }
  };
}
