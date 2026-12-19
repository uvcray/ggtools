import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ArrowUpRight, FileText } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { pdfTools } from "@/config/pdf-tools";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("PdfPage");
  return pageMetadata(locale, "/pdf", t("title"), t("description"));
}
export default async function PdfToolsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("PdfPage");
  const lang = locale === "tr" ? "tr" : "en";
  return (
    <section className="tool-page section-wrap pdf-tools-page">
      <Link href="/" className="back-link">
        {t("backHome")}
      </Link>
      <div className="tool-page-heading">
        <span className="section-eyebrow">{t("category")}</span>
        <h1>{t("title")}</h1>
        <p>{t("description")}</p>
      </div>
      <div className="text-tool-list">
        {pdfTools.map((tool) => (
          <Link href={`/pdf/${tool.slug}`} className="text-tool-card pdf-tool-card" key={tool.slug}>
            <span className="tool-list-icon">
              <FileText size={19} />
            </span>
            <span className="tool-list-copy">
              <strong>{tool.title[lang]}</strong>
              <small>{tool.description[lang]}</small>
            </span>
            <ArrowUpRight size={18} />
          </Link>
        ))}
      </div>
    </section>
  );
}
