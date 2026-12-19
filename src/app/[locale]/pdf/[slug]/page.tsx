import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ToolStructuredData } from "@/components/tool-structured-data";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getPdfTool, pdfTools } from "@/config/pdf-tools";
import { PdfToolWorkspace } from "@/components/pdf-tool-workspace";
import { PdfCompressorWorkspace } from "@/components/pdf-compressor-workspace";
import { PdfAdvancedWorkspace } from "@/components/pdf-advanced-workspace";
import { PdfUtilityWorkspace } from "@/components/pdf-utility-workspace";
export const dynamic = "force-static";
export function generateStaticParams() {
  return ["en", "tr"].flatMap((locale) => pdfTools.map((tool) => ({ locale, slug: tool.slug })));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const tool = getPdfTool(slug);
  if (!tool) return {};
  const lang = locale === "tr" ? "tr" : "en";
  return pageMetadata(locale, `/pdf/${slug}`, tool.title[lang], tool.description[lang]);
}
export default async function PdfToolPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const tool = getPdfTool(slug);
  if (!tool) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("PdfPage");
  const lang = locale === "tr" ? "tr" : "en";
  const workspace =
    slug === "pdf-text-extractor" || slug === "text-to-pdf" ? (
      <PdfUtilityWorkspace slug={slug} locale={lang} />
    ) : slug === "pdf-editor" ? (
      <PdfAdvancedWorkspace locale={lang} />
    ) : slug === "pdf-compressor" ? (
      <PdfCompressorWorkspace locale={lang} />
    ) : (
      <PdfToolWorkspace slug={slug} locale={lang} />
    );
  return (
    <>
      <ToolStructuredData
        name={tool.title[lang]}
        description={tool.description[lang]}
        locale={locale}
        path={"/pdf/" + slug}
        category="UtilitiesApplication"
      />
      <section className="tool-page section-wrap">
        <Link href="/pdf" className="back-link">
          <ArrowLeft size={15} />
          {t("back")}
        </Link>
        <div className="tool-page-heading">
          <span className="section-eyebrow">{t("category")}</span>
          <h1>{tool.title[lang]}</h1>
          <p>{tool.description[lang]}</p>
          <div className="local-badge">
            <CheckCircle2 size={14} />
            {t("localBadge")}
          </div>
        </div>
        {workspace}
      </section>
    </>
  );
}
