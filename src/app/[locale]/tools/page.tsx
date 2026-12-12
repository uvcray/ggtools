import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ArrowUpRight,Calculator,FileText,Image as ImageIcon,FileArchive,WandSparkles,Code2 } from "lucide-react";
import { getTranslations,setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { textTools } from "@/config/text-tools";
import { calculatorTools } from "@/config/calculator-tools";
import { imageTools } from "@/config/image-tools";
import { pdfTools } from "@/config/pdf-tools";
import { generatorTools } from "@/config/generator-tools";
import { developerTools } from "@/config/developer-tools";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{const {locale}=await params;const t=await getTranslations("AllToolsPage");return pageMetadata(locale,"/tools",t("title"),t("description"),["en","tr","es","ar","ru","fr"]);}
export default async function AllToolsPage({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params;setRequestLocale(locale);const t=await getTranslations("AllToolsPage");const lang=locale==="tr"?"tr":"en";
 const groups=[{title:t("pdf"),icon:FileArchive,items:pdfTools,base:"/pdf",accent:"pdf"},{title:t("text"),icon:FileText,items:textTools,base:"/tools",accent:"text"},{title:t("calculators"),icon:Calculator,items:calculatorTools,base:"/calculators",accent:"calculators"},{title:t("images"),icon:ImageIcon,items:imageTools,base:"/images",accent:"image"},{title:t("generators"),icon:WandSparkles,items:generatorTools,base:"/generators",accent:"generators"},{title:t("developer"),icon:Code2,items:developerTools,base:"/developer",accent:"developer"}];
 return <section className="tool-page section-wrap"><Link href="/" className="back-link">{t("backHome")}</Link><div className="tool-page-heading"><span className="section-eyebrow">{t("eyebrow")}</span><h1>{t("title")}</h1><p>{t("description")}</p></div>{groups.map(({title,icon:Icon,items,base,accent})=><div className={`all-tools-group tools-accent-${accent}`} key={base}><h2><Icon size={18}/>{title}</h2><div className="text-tool-list">{items.map(tool=><Link href={`${base}/${tool.slug}`} className="text-tool-card" key={tool.slug}><span className="tool-list-copy"><strong>{tool.title[lang]}</strong><small>{tool.description[lang]}</small></span><ArrowUpRight size={18}/></Link>)}</div></div>)}</section>;
}