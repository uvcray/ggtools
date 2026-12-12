import { getTranslations,setRequestLocale } from "next-intl/server";
import { ShieldCheck,Sparkles } from "lucide-react";
import { categories } from "@/config/categories";
import { Link } from "@/i18n/navigation";

const categoryHrefs:Record<string,string>={pdf:"/pdf",text:"/tools/text",calculators:"/calculators",image:"/images",generators:"/generators",developer:"/developer"};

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
    <div className="hero-meta hero-enter delay-3"><span><Sparkles size={15}/>{t("availableTools")}</span><span className="meta-divider"/><span><ShieldCheck size={15}/>{t("privacyMeta")}</span></div>\n    <div className="principles-strip hero-enter delay-3"><span><ShieldCheck size={15}/><b>{t("principlePrivacy")}</b><small>{t("principlePrivacySub")}</small></span><span><span className="principle-icon">0</span><b>{t("principleNoAccount")}</b><small>{t("principleNoAccountSub")}</small></span><span><Sparkles size={15}/><b>{t("principleFast")}</b><small>{t("principleFastSub")}</small></span></div>
   </div>
   <div className="hero-visual" aria-label={locale==="tr"?"Araç kategorilerini seç":"Select a tool category"}>
    <div className="visual-orbit visual-orbit-one"/><div className="visual-orbit visual-orbit-two"/>
    <div className="visual-core"><span className="core-ring"><span>gg</span></span><small>YOUR TOOLKIT</small></div>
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
  <div className="hero-bottom-note"><span/><span>TOOLS FOR EVERYDAY WORK</span><span/></div>
 </section>
 <section className="privacy-section section-wrap"><div className="privacy-panel privacy-panel-v2"><div className="privacy-icon"><ShieldCheck size={24}/></div><div className="privacy-copy"><span className="section-eyebrow">{t("privacyBadge")}</span><h2>{t("privacyTitle")}</h2><p>{t("privacyDescription")}</p></div><div className="privacy-decoration"><span/><span/><span/></div><div className="privacy-stamp"><ShieldCheck size={15}/> LOCAL-FIRST</div></div></section>
 </>;
}
