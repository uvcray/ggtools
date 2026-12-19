import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { textTools } from "@/config/text-tools";
import { calculatorTools } from "@/config/calculator-tools";
import { imageTools } from "@/config/image-tools";
import { pdfTools } from "@/config/pdf-tools";
import { developerTools } from "@/config/developer-tools";
import { ToolDirectory } from "@/components/tool-directory";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("AllToolsPage");
  return pageMetadata(locale, "/tools", t("title"), t("description"));
}
export default async function AllToolsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("AllToolsPage");
  const lang = locale === "tr" ? "tr" : "en";
  const items = [
    ...pdfTools.map((x) => ({
      slug: x.slug,
      title: x.title[lang],
      description: x.description[lang],
      href: "/pdf/" + x.slug,
      category: "pdf",
      categoryLabel: t("pdf"),
    })),
    ...imageTools.map((x) => ({
      slug: x.slug,
      title: x.title[lang],
      description: x.description[lang],
      href: "/images/" + x.slug,
      category: "image",
      categoryLabel: t("images"),
    })),
    ...textTools.map((x) => ({
      slug: x.slug,
      title: x.title[lang],
      description: x.description[lang],
      href: "/tools/" + x.slug,
      category: "text",
      categoryLabel: t("text"),
    })),
    ...calculatorTools.map((x) => ({
      slug: x.slug,
      title: x.title[lang],
      description: x.description[lang],
      href: "/calculators/" + x.slug,
      category: "calculators",
      categoryLabel: t("calculators"),
    })),
    ...developerTools.map((x) => ({
      slug: x.slug,
      title: x.title[lang],
      description: x.description[lang],
      href: "/developer/" + x.slug,
      category: "developer",
      categoryLabel: t("developer"),
    })),
  ];
  return (
    <ToolDirectory
      locale={lang}
      items={items}
      labels={{
        search: t("search"),
        all: t("all"),
        empty: t("empty"),
        result: t("results"),
        back: t("backHome"),
        eyebrow: t("eyebrow"),
        title: t("title"),
        description: t("description"),
      }}
    />
  );
}
