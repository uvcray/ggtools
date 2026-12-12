import { ArrowUpRight, Calculator, FileText, Image as ImageIcon, FileArchive } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { textTools } from "@/config/text-tools";
import { calculatorTools } from "@/config/calculator-tools";
import { imageTools } from "@/config/image-tools";
import { pdfTools } from "@/config/pdf-tools";
export default async function AllToolsPage({params}:{params:Promise<{locale:string}>}) {
 const {locale}=await params;setRequestLocale(locale);const t=await getTranslations("AllToolsPage");const lang=locale==="tr"?"tr":"en";
 return <section className="tool-page section-wrap"><Link href="/" className="back-link">{t("backHome")}</Link><div className="tool-page-heading"><span className="section-eyebrow">{t("eyebrow")}</span><h1>{t("title")}</h1><p>{t("description")}</p></div>
 <div className="all-tools-group"><h2><FileArchive size={18}/>{t("pdf")}</h2><div className="text-tool-list">{pdfTools.map(tool=><Link href={`/pdf/${tool.slug}`} className="text-tool-card" key={tool.slug}><span className="tool-list-copy"><strong>{tool.title[lang]}</strong><small>{tool.description[lang]}</small></span><ArrowUpRight size={18}/></Link>)}</div></div>\n <div className="all-tools-group"><h2><FileText size={18}/>{t("text")}</h2><div className="text-tool-list">{textTools.map(tool=><Link href={`/tools/${tool.slug}`} className="text-tool-card" key={tool.slug}><span className="tool-list-copy"><strong>{tool.title[lang]}</strong><small>{tool.description[lang]}</small></span><ArrowUpRight size={18}/></Link>)}</div></div>
 <div className="all-tools-group"><h2><Calculator size={18}/>{t("calculators")}</h2><div className="text-tool-list">{calculatorTools.map(tool=><Link href={`/calculators/${tool.slug}`} className="text-tool-card" key={tool.slug}><span className="tool-list-copy"><strong>{tool.title[lang]}</strong><small>{tool.description[lang]}</small></span><ArrowUpRight size={18}/></Link>)}</div></div>
 <div className="all-tools-group"><h2><ImageIcon size={18}/>{t("images")}</h2><div className="text-tool-list">{imageTools.map(tool=><Link href={`/images/${tool.slug}`} className="text-tool-card" key={tool.slug}><span className="tool-list-copy"><strong>{tool.title[lang]}</strong><small>{tool.description[lang]}</small></span><ArrowUpRight size={18}/></Link>)}</div></div></section>;
}
