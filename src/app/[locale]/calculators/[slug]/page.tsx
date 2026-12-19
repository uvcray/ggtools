import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ToolStructuredData } from "@/components/tool-structured-data";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { calculatorTools, getCalculatorTool } from "@/config/calculator-tools";
import { CalculatorWorkspace } from "@/components/calculator-workspace";
import { UnitConverterWorkspace } from "@/components/unit-converter-workspace";
import { FinancialCalculatorsWorkspace } from "@/components/financial-calculators-workspace";
export const dynamic = "force-static";
export function generateStaticParams() {
  return ["en", "tr"].flatMap((locale) =>
    calculatorTools.map((tool) => ({ locale, slug: tool.slug })),
  );
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const tool = getCalculatorTool(slug);
  if (!tool) return {};
  const lang = locale === "tr" ? "tr" : "en";
  return pageMetadata(locale, `/calculators/${slug}`, tool.title[lang], tool.description[lang]);
}
export default async function CalculatorPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const tool = getCalculatorTool(slug);
  if (!tool) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("CalculatorPage");
  const lang = locale === "tr" ? "tr" : "en";
  return (
    <>
      <ToolStructuredData
        name={tool.title[lang]}
        description={tool.description[lang]}
        locale={locale}
        path={"/calculators/" + slug}
        category="UtilitiesApplication"
      />
      <section className="tool-page section-wrap">
        <Link href="/calculators" className="back-link">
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
        {slug === "unit-converter" ? (
          <UnitConverterWorkspace locale={lang} />
        ) : slug === "financial-calculators" ? (
          <FinancialCalculatorsWorkspace locale={lang} />
        ) : (
          <CalculatorWorkspace slug={slug} locale={lang} />
        )}
      </section>
    </>
  );
}
