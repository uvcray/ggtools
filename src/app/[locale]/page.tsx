import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import { getTranslations,setRequestLocale } from "next-intl/server";
import { ShieldCheck,UserRoundCheck,Zap } from "lucide-react";
import { categories } from "@/config/categories";
import { Link } from "@/i18n/navigation";
import { ToolSearch } from "@/components/tool-search";
import { pdfTools } from "@/config/pdf-tools";
import { imageTools } from "@/config/image-tools";
import { developerTools } from "@/config/developer-tools";
import { calculatorTools } from "@/config/calculator-tools";

const categoryHrefs:Record<string,string>={pdf:"/pdf",text:"/tools/text",calculators:"/calculators",image:"/images",developer:"/developer"};

export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{const {locale}=await params;const t=await getTranslations("Home");return pageMetadata(locale,"/",t("titleStart")+" "+t("titleAccent"),t("description"),["en","tr"]);}
export default async function HomePage({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params;setRequestLocale(locale);const t=await getTranslations("Home");const c=await getTranslations("Categories");
 const lang=locale==="tr"?"tr":"en";
 const featured=[
  {tool:pdfTools.find(x=>x.slug==="pdf-editor"),href:"/pdf/pdf-editor",category:"pdf"},
  {tool:imageTools.find(x=>x.slug==="image-compressor"),href:"/images/image-compressor",category:"image"},
  {tool:developerTools.find(x=>x.slug==="csv-json-converter"),href:"/developer/csv-json-converter",category:"developer"},
  {tool:calculatorTools.find(x=>x.slug==="financial-calculators"),href:"/calculators/financial-calculators",category:"calculators"}
 ].filter((item):item is {tool:NonNullable<typeof item.tool>;href:string;category:string}=>Boolean(item.tool));
 const structuredData={"@context":"https://schema.org","@graph":[{"@type":"WebSite","name":"Raykit","url":"https://raykit.online/","description":t("description")},{"@type":"Organization","name":"Raykit","url":"https://raykit.online/"}]};
 return <>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g,"\\u003c")}} />
 <section className="hero-section hero-v2">
  <div className="hero-grid" aria-hidden="true"/>
  <div className="hero-glow hero-glow-one"/><div className="hero-glow hero-glow-two"/>
  <div className="hero-inner-v2">
   <div className="hero-content hero-copy-v2">
    <h1 className="hero-enter delay-1">{t("titleStart")}<br/><span>{t("titleAccent")}</span></h1>
    <p className="hero-description hero-enter delay-2">{t("description")}</p>
    <div className="hero-search-enter"><ToolSearch /></div>
   </div>
   <div className="hero-visual" aria-label={locale==="tr"?"Araç kategorisini seç":"Select a tool category"}>
    <div className="visual-orbit visual-orbit-one"/><div className="visual-orbit visual-orbit-two"/>
    <div className="visual-core"><span className="core-ring"><Image src="/raykit-logo.svg" alt="Raykit" width={96} height={60} priority className="core-logo"/></span><small>{locale==="tr"?"ARAÇ KUTUN":"YOUR TOOLKIT"}</small></div>
    {categories.map(({id,count,icon:Icon,accent},index)=>(
     <Link href={categoryHrefs[id]} key={id} className={`visual-card visual-card-${index+1} visual-card-link accent-${accent}`} aria-label={`${c(id)}: ${count} ${locale==="tr"?"araç":"tools"}`}>
      <span className="visual-icon"><Icon size={18}/></span>
      <span className="visual-card-copy"><b>{c(id)}</b><small>{String(count).padStart(2,"0")} {locale==="tr"?"ARAÇ":"TOOLS"}</small></span>
      <span className="visual-card-arrow" aria-hidden="true">↗</span>
     </Link>
    ))}
    <div className="visual-spark spark-one">✳</div><div className="visual-spark spark-two">✳</div>
   </div>
  </div>
  <div className="hero-bottom-note"><span/><span>{locale==="tr"?"GÜNLÜK İŞLER İÇİN ARAÇLAR":"TOOLS FOR EVERYDAY WORK"}</span><span/></div>
 </section>
 <section className="featured-tools-section section-wrap"><div className="featured-tools-heading"><span className="section-eyebrow">{t("featuredEyebrow")}</span><h2>{t("featuredTitle")}</h2><p>{t("featuredDescription")}</p></div><div className="featured-tools-grid">{featured.map(({tool,href,category})=><Link href={href} key={tool.slug} className={`featured-tool-card accent-${category==="pdf"?"red":category==="image"?"violet":category==="developer"?"green":"amber"}`}><span className="featured-tool-category">{c(category)}</span><strong>{tool.title[lang]}</strong><small>{tool.description[lang]}</small><span className="featured-tool-link">{t("featuredAction")} <span aria-hidden="true">↗</span></span></Link>)}</div></section>\n <section className="privacy-section section-wrap" aria-label={locale==="tr"?"Raykit kullanım ilkeleri":"Raykit principles"}><div className="privacy-panel privacy-panel-v2 principles-panel"><article className="principle-item"><span className="principle-item-icon"><ShieldCheck size={22}/></span><div><h2>{t("principlePrivacy")}</h2><p>{t("principlePrivacySub")}</p></div></article><article className="principle-item"><span className="principle-item-icon"><UserRoundCheck size={22}/></span><div><h2>{t("principleNoAccount")}</h2><p>{t("principleNoAccountSub")}</p></div></article><article className="principle-item"><span className="principle-item-icon"><Zap size={22}/></span><div><h2>{t("principleFast")}</h2><p>{t("principleFastSub")}</p></div></article></div></section>
 </>;
}
