import type { MetadataRoute } from "next";
import { textTools } from "@/config/text-tools";
import { calculatorTools } from "@/config/calculator-tools";
import { imageTools } from "@/config/image-tools";
import { pdfTools } from "@/config/pdf-tools";
import { developerTools } from "@/config/developer-tools";
import { absoluteSiteUrl } from "@/config/site";

const locales = ["en", "tr"] as const;
const translatedPaths = ["", "/about", "/privacy", "/terms"];
const toolListingPaths = ["/tools", "/tools/text", "/calculators", "/images", "/pdf", "/developer"];
const toolPaths = [
  ...textTools.map((tool) => "/tools/" + tool.slug),
  ...calculatorTools.map((tool) => "/calculators/" + tool.slug),
  ...imageTools.map((tool) => "/images/" + tool.slug),
  ...pdfTools.map((tool) => "/pdf/" + tool.slug),
  ...developerTools.map((tool) => "/developer/" + tool.slug),
];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const make = (path: string, priority: number) =>
    locales.map((locale) => ({
      url: absoluteSiteUrl("/" + locale + path),
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: {
          en: absoluteSiteUrl("/en" + path),
          tr: absoluteSiteUrl("/tr" + path),
          "x-default": absoluteSiteUrl("/en" + path),
        },
      },
    }));

  return [
    ...translatedPaths.flatMap((path) => make(path, path === "" ? 1 : 0.8)),
    ...toolListingPaths.flatMap((path) => make(path, 0.8)),
    ...toolPaths.flatMap((path) => make(path, 0.65)),
  ];
}
