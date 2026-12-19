import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ToolStructuredData } from "@/components/tool-structured-data";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getTextTool, textTools } from "@/config/text-tools";
import { TextToolWorkspace } from "@/components/text-tool-workspace";
import { TextCleanerWorkspace } from "@/components/text-cleaner-workspace";

export const dynamic = "force-static";
export function generateStaticParams() {
  return ["en", "tr"].flatMap((locale) => textTools.map((tool) => ({ locale, slug: tool.slug })));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const tool = getTextTool(slug);
  if (!tool) return {};
  const lang = locale === "tr" ? "tr" : "en";
  return pageMetadata(locale, `/tools/${slug}`, tool.title[lang], tool.description[lang]);
}
export default async function TextToolPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const tool = getTextTool(slug);
  if (!tool) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("ToolPage");
  const safeLocale = locale === "tr" ? "tr" : "en";
  return (
    <>
      <ToolStructuredData
        name={tool.title[safeLocale]}
        description={tool.description[safeLocale]}
        locale={locale}
        path={"/tools/" + slug}
        category="UtilitiesApplication"
      />
      <section className="tool-page section-wrap">
        <Link href="/tools/text" className="back-link">
          <ArrowLeft size={15} />
          {t("back")}
        </Link>
        <div className="tool-page-heading">
          <span className="section-eyebrow">{t("category")}</span>
          <h1>{tool.title[safeLocale]}</h1>
          <p>{tool.description[safeLocale]}</p>
          <div className="local-badge">
            <CheckCircle2 size={14} />
            {t("localBadge")}
          </div>
        </div>
        {slug === "text-cleaner" ? (
          <TextCleanerWorkspace locale={safeLocale} />
        ) : (
          <TextToolWorkspace slug={slug} locale={safeLocale} />
        )}
      </section>
    </>
  );
}
