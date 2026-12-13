import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ToolStructuredData } from "@/components/tool-structured-data";
import { notFound } from "next/navigation";
import { ArrowLeft,CheckCircle2 } from "lucide-react";
import { getTranslations,setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { developerTools,getDeveloperTool } from "@/config/developer-tools";
import { GeneratorDeveloperWorkspace } from "@/components/generator-developer-workspace";
import { CsvConverterWorkspace } from "@/components/csv-converter-workspace";
export const dynamic = "force-static";
export function generateStaticParams(){return ["en","tr","ru"].flatMap(locale=>developerTools.map(tool=>({locale,slug:tool.slug})));}
export async function generateMetadata({params}:{params:Promise<{locale:string;slug:string}>}):Promise<Metadata>{const {locale,slug}=await params;const tool=getDeveloperTool(slug);if(!tool)return {};const lang=locale==="tr"?"tr":locale==="ru"?"ru":"en";return pageMetadata(locale,`/developer/${slug}`,tool.title[lang],tool.description[lang]);}
export default async function DeveloperToolPage({params}:{params:Promise<{locale:string;slug:string}>}){const {locale,slug}=await params;const tool=getDeveloperTool(slug);if(!tool)notFound();setRequestLocale(locale);const t=await getTranslations("DeveloperPage");const lang=locale==="tr"?"tr":locale==="ru"?"ru":"en";return <><ToolStructuredData name={tool.title[lang]} description={tool.description[lang]} locale={locale} path={"/developer/"+slug} category="DeveloperApplication" /><section className="tool-page section-wrap"><Link href="/developer" className="back-link"><ArrowLeft size={15}/>{t("back")}</Link><div className="tool-page-heading"><span className="section-eyebrow">{t("category")}</span><h1>{tool.title[lang]}</h1><p>{tool.description[lang]}</p><div className="local-badge"><CheckCircle2 size={14}/>{t("localBadge")}</div></div>{slug==="csv-to-json"||slug==="json-to-csv"?<CsvConverterWorkspace slug={slug} locale={lang}/>:<GeneratorDeveloperWorkspace slug={slug} locale={lang}/>}</section></>;}