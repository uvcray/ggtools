import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ToolStructuredData } from "@/components/tool-structured-data";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getImageTool, imageTools } from "@/config/image-tools";
import { ImageToolWorkspace } from "@/components/image-tool-workspace";
import { ImageCompressorWorkspace } from "@/components/image-compressor-workspace";
import { PsdEditorWorkspace } from "@/components/psd-editor-workspace";
import { QrScannerWorkspace } from "@/components/qr-scanner-workspace";
import { ImageMetadataWorkspace } from "@/components/image-metadata-workspace";
export const dynamic = "force-static";
export function generateStaticParams() {
  return ["en", "tr"].flatMap((locale) => imageTools.map((tool) => ({ locale, slug: tool.slug })));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const tool = getImageTool(slug);
  if (!tool) return {};
  const lang = locale === "tr" ? "tr" : "en";
  return pageMetadata(locale, `/images/${slug}`, tool.title[lang], tool.description[lang]);
}
export default async function ImageToolPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const tool = getImageTool(slug);
  if (!tool) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("ImagePage");
  const lang = locale === "tr" ? "tr" : "en";
  return (
    <>
      <ToolStructuredData
        name={tool.title[lang]}
        description={tool.description[lang]}
        locale={locale}
        path={"/images/" + slug}
        category="UtilitiesApplication"
      />
      <section className="tool-page section-wrap">
        <Link href="/images" className="back-link">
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
        {slug === "image-metadata-cleaner" || slug === "heic-to-jpg" ? (
          <ImageMetadataWorkspace slug={slug} locale={lang} />
        ) : slug === "qr-code-scanner" ? (
          <QrScannerWorkspace locale={lang} />
        ) : slug === "image-compressor" ? (
          <ImageCompressorWorkspace locale={lang} />
        ) : slug === "psd-editor" ? (
          <PsdEditorWorkspace locale={lang} />
        ) : (
          <ImageToolWorkspace slug={slug} locale={lang} />
        )}
      </section>
    </>
  );
}
