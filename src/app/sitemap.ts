import type { MetadataRoute } from "next";
import { textTools } from "@/config/text-tools";
import { calculatorTools } from "@/config/calculator-tools";
import { imageTools } from "@/config/image-tools";
import { pdfTools } from "@/config/pdf-tools";
import { generatorTools } from "@/config/generator-tools";
import { developerTools } from "@/config/developer-tools";
import { routing } from "@/i18n/routing";

const base = "https://gunestools.vercel.app";
const translatedPaths = ["", "/about", "/privacy", "/terms"];
const toolListingPaths = ["/tools", "/tools/text", "/calculators", "/images", "/pdf", "/generators", "/developer"];
const toolPaths = [
  ...textTools.map((x) => "/tools/" + x.slug),
  ...calculatorTools.map((x) => "/calculators/" + x.slug),
  ...imageTools.map((x) => "/images/" + x.slug),
  ...pdfTools.map((x) => "/pdf/" + x.slug),
  ...generatorTools.map((x) => "/generators/" + x.slug),
  ...developerTools.map((x) => "/developer/" + x.slug)
];

export default function sitemap(): MetadataRoute.Sitemap {
  const translated = translatedPaths.flatMap((path) => routing.locales.map((locale) => ({
    url: base + "/" + locale + path,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : path.split("/").length <= 2 ? 0.8 : 0.65,
    alternates: { languages: { ...Object.fromEntries(routing.locales.map((code) => [code, base + "/" + code + path])), "x-default": base + "/en" + path } }
  })));
  const listings = toolListingPaths.flatMap((path) => (["en", "tr"] as const).map((locale) => ({
    url: base + "/" + locale + path,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
    alternates: { languages: { en: base + "/en" + path, tr: base + "/tr" + path, "x-default": base + "/en" + path } }
  })));
  // Tool detail pages currently have complete UI copy only in English and Turkish.
  // Other locales are deliberately noindex and excluded until their translations ship.
  const tools = toolPaths.flatMap((path) => (["en", "tr"] as const).map((locale) => ({
    url: base + "/" + locale + path,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.65,
    alternates: { languages: { en: base + "/en" + path, tr: base + "/tr" + path, "x-default": base + "/en" + path } }
  })));
  return [...translated, ...listings, ...tools];
}
