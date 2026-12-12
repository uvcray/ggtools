import { getTranslations,setRequestLocale } from "next-intl/server";
import { ArrowUpRight,ShieldCheck,Sparkles,FileText,Image as ImageIcon,Type,Calculator,WandSparkles,Code2,MousePointer2,Command } from "lucide-react";
import { categories } from "@/config/categories";
import { Link } from "@/i18n/navigation";
import { ToolSearch } from "@/components/tool-search";
const categoryHrefs:Record<string,string>={pdf:"/pdf",text:"/tools/text",calculators:"/calculators",image:"/images",generators:"/generators",developer:"/developer"};
const categoryVisuals:Record<string,{label:string;icon:typeof FileText;hint:string}>={pdf:{label:"PDF",icon:FileText,hint:"Merge · Split · Convert"},text:{label:"Text",icon:Type,hint:"Count · Clean · Compare"},calculators:{label:"Math",icon:Calculator,hint:"Calculate · Estimate"},image:{label:"Image",icon:ImageIcon,hint:"Resize · Compress"},generators:{label:"Create",icon:WandSparkles,hint:"QR · Password · UUID"},developer:{label:"Dev",icon:Code2,hint:"JSON · Base64 · URL"}};
export default async function HomePage({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params;setRequestLocale(locale);const t=await getTranslations("Home");const c=await getTranslations("Categories");
 return <>
 <section className="hero-section hero-v2">
  <div className="hero-grid" aria-hidden="true"/>
  <div className="hero-glow hero-glow-one"/><div className="hero-glow hero-glow-two"/>
  <div className="hero-inner-v2">
   <div className="hero-content hero-copy-v2">
    <div className="eyebrow hero-enter"><span className="eyebrow-dot"/>{t("eyebrow")}</div>
    <h1 className="hero-enter delay-1">{t("titleStart")}<br/><span>{t("titleAccent")}</span></h1>
    <p className="hero-description hero-enter delay-2">{t("description")}</p>
    <div className="hero-search-enter delay-3"><ToolSearch/></div>
    <div className="hero-meta hero-enter delay-4"><span><Sparkles size={15}/>{t("availableTools")}</span><span className="meta-divider"/><span><ShieldCheck size={15}/>{t("privacyMeta")}</span></div>
   </div>
   <div className="hero-visual" aria-label="A visual overview of the online tool collection">
    <div className="visual-orbit visual-orbit-one"/><div className="visual-orbit visual-orbit-two"/>
    <div className="visual-core"><span className="core-ring"><span>gg</span></span><small>YOUR TOOLKIT</small></div>
    <div className="visual-card visual-card-a"><span className="visual-icon violet"><FileText size={17}/></span><span><b>PDF tools</b><small>Ready to work</small></span><i/></div>
    <div className="visual-card visual-card-b"><span className="visual-icon cyan"><ImageIcon size={17}/></span><span><b>Image studio</b><small>Quick edits</small></span><i/></div>
    <div className="visual-card visual-card-c"><span className="visual-icon amber"><Calculator size={17}/></span><span><b>Calculators</b><small>Instant answers</small></span><i/></div>
    <div className="visual-card visual-card-d"><span className="visual-icon green"><Code2 size={17}/></span><span><b>Developer</b><small>Clean utilities</small></span><i/></div>
    <div className="visual-cursor"><MousePointer2 size={17}/><span>Explore tools</span></div>
    <div className="visual-spark spark-one">✳</div><div className="visual-spark spark-two">✳</div>
   </div>
  </div>
  <div className="hero-bottom-note"><span/><span>TOOLS FOR EVERYDAY WORK</span><span/></div>
 </section>
 <section className="toolbox-section section-wrap" id="toolbox">
  <div className="section-heading category-heading-v2"><div><span className="section-eyebrow">{t("categoriesEyebrow")}</span><h2>{t("categoriesTitle")}</h2><p>{t("categoriesDescription")}</p></div><span className="planned-count">06 COLLECTIONS <ArrowUpRight size={15}/></span></div>
  <div className="category-grid category-grid-v2">{categories.map(({id,count,icon:Icon,accent},index)=>{const visual=categoryVisuals[id];return <Link href={categoryHrefs[id]} className={`category-card category-card-v2 accent-${accent}`} key={id} style={{"--card-index":index} as React.CSSProperties}><div className="category-card-top"><span className="category-icon"><Icon size={21}/></span><span className="category-count">{String(count).padStart(2,"0")} {locale==="tr"?"ARAÇ":"TOOLS"}</span></div><div className="category-card-title"><h3>{c(id)}</h3><span className="category-arrow"><ArrowUpRight size={17}/></span></div><p className="category-card-hint">{visual.hint}</p><div className="category-card-footer"><span className="category-visual-label">{visual.label} / 0{index+1}</span><span className="category-progress"><i/></span></div><span className="category-watermark"><visual.icon size={82}/></span></Link>})}</div>
  <p className="release-note">{t("comingSoon")}</p>
 </section>
 <section className="privacy-section section-wrap"><div className="privacy-panel privacy-panel-v2"><div className="privacy-icon"><ShieldCheck size={24}/></div><div className="privacy-copy"><span className="section-eyebrow">{t("privacyBadge")}</span><h2>{t("privacyTitle")}</h2><p>{t("privacyDescription")}</p></div><div className="privacy-decoration"><span/><span/><span/></div><div className="privacy-stamp"><ShieldCheck size={15}/> LOCAL-FIRST</div></div></section>
 </>;
}