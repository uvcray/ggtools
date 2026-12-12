import { getTranslations, setRequestLocale } from "next-intl/server";
import { Search, ArrowUpRight, ShieldCheck, Sparkles } from "lucide-react";
import { categories } from "@/config/categories";
import { Link } from "@/i18n/navigation";
export default async function HomePage({params}:{params:Promise<{locale:string}>}) {
 const {locale}=await params; setRequestLocale(locale);
 const t=await getTranslations("Home"); const c=await getTranslations("Categories");
 return <>
 <section className="hero-section"><div className="hero-grid" aria-hidden="true"/><div className="hero-glow hero-glow-one"/><div className="hero-glow hero-glow-two"/><div className="hero-content">
 <div className="eyebrow"><span className="eyebrow-dot"/>{t("eyebrow")}</div>
 <h1>{t("titleStart")}<br/><span>{t("titleAccent")}</span></h1>
 <p className="hero-description">{t("description")}</p>
 <div className="search-shell"><Search size={19}/><input aria-label={t("searchPlaceholder")} placeholder={t("searchPlaceholder")} disabled/><kbd>⌘ K</kbd></div><p className="search-hint">{t("searchHint")}</p>
 <div className="hero-meta"><span><Sparkles size={15}/>{t("availableTools")}</span><span className="meta-divider"/><span><ShieldCheck size={15}/>{t("privacyMeta")}</span></div>
 </div><div className="hero-orbit orbit-a"/><div className="hero-orbit orbit-b"/><div className="hero-cross cross-a">+</div><div className="hero-cross cross-b">+</div></section>
 <section className="toolbox-section section-wrap" id="toolbox"><div className="section-heading"><div><span className="section-eyebrow">{t("categoriesEyebrow")}</span><h2>{t("categoriesTitle")}</h2><p>{t("categoriesDescription")}</p></div><span className="planned-count">6 categories <ArrowUpRight size={15}/></span></div>
 <div className="category-grid">{categories.map(({id,count,icon:Icon,accent})=><article className={`category-card accent-${accent}`} key={id}><div className="category-topline"><span className="category-icon"><Icon size={21}/></span><span className="category-count">{count} {locale === "tr" ? "araç" : "tools"}</span></div><h3>{c(id)}</h3><div className="category-bottom"><span className="status-dot"/>{id === "text" || id === "calculators" ? <Link href={id === "text" ? "/tools/text" : "/calculators"} className="category-action">{locale === "tr" ? "Araçları kullan" : "Use tools"}</Link> : t("planned")}<ArrowUpRight className="card-arrow" size={17}/></div></article>)}</div><p className="release-note">{t("comingSoon")}</p></section>
 <section className="privacy-section section-wrap"><div className="privacy-panel"><div className="privacy-icon"><ShieldCheck size={24}/></div><div className="privacy-copy"><span className="section-eyebrow">{t("privacyBadge")}</span><h2>{t("privacyTitle")}</h2><p>{t("privacyDescription")}</p></div><div className="privacy-decoration"><span/><span/><span/></div></div></section>
 </>;
}