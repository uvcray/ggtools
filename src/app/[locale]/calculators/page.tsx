import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ArrowUpRight, Calculator } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { calculatorTools } from "@/config/calculator-tools";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("CalculatorPage");
  return pageMetadata(locale, "/calculators", t("title"), t("description"));
}
export default async function CalculatorsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("CalculatorPage");
  const lang = locale === "tr" ? "tr" : "en";
  return (
    <section className="tool-page section-wrap">
      <Link href="/" className="back-link">
        {t("backHome")}
      </Link>
      <div className="tool-page-heading">
        <span className="section-eyebrow">{t("category")}</span>
        <h1>{t("title")}</h1>
        <p>{t("description")}</p>
      </div>
      <div className="text-tool-list">
        {calculatorTools.map((tool) => (
          <Link href={`/calculators/${tool.slug}`} className="text-tool-card" key={tool.slug}>
            <span className="tool-list-icon">
              <Calculator size={19} />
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
