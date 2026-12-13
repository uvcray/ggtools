import type { MetadataRoute } from "next";
import { textTools } from "@/config/text-tools";
import { calculatorTools } from "@/config/calculator-tools";
import { imageTools } from "@/config/image-tools";
import { pdfTools } from "@/config/pdf-tools";
import { developerTools } from "@/config/developer-tools";
import { routing } from "@/i18n/routing";

const base = "https://gunestools.vercel.app";
const translatedPaths = ["", "/about", "/privacy", "/terms"];
const toolListingPaths = ["/tools", "/tools/text", "/calculators", "/images", "/pdf", "/developer"];
const toolPaths = [
  ...textTools.map((x) => "/tools/" + x.slug),
  ...calculatorTools.map((x) => "/calculators/" + x.slug),
  ...imageTools.map((x) => "/images/" + x.slug),
  ...pdfTools.map((x) => "/pdf/" + x.slug),
  ...developerTools.map((x) => "/developer/" + x.slug)
];

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const translated = translatedPaths.flatMap((path) => (["en", "tr", "ru"] as const).map((locale) => ({
    url: base + "/" + locale + path,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : path.split("/").length <= 2 ? 0.8 : 0.65,
    alternates: { languages: { ...Object.fromEntries(routing.locales.map((code) => [code, base + "/" + code + path])), "x-default": base + "/en" + path } }
  })));
  const listings = toolListingPaths.flatMap((path) => (["en", "tr", "ru"] as const).map((locale) => ({
    url: base + "/" + locale + path,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    alternates: { languages: { en: base + "/en" + path, tr: base + "/tr" + path, ru: base + "/ru" + path, "x-default": base + "/en" + path } }
  })));
  // Tool detail pages have localized titles, descriptions and workspace copy in all supported locales.
  const tools = toolPaths.flatMap((path) => (["en", "tr", "ru"] as const).map((locale) => ({
    url: base + "/" + locale + path,
    changeFrequency: "monthly" as const,
    priority: 0.65,
    alternates: { languages: { en: base + "/en" + path, tr: base + "/tr" + path, ru: base + "/ru" + path, "x-default": base + "/en" + path } }
  })));
  return [...translated, ...listings, ...tools];
}
