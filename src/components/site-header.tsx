"use client";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { ThemeToggle } from "./theme-toggle";
const languages=[
 {code:"en",flag:"🇬🇧",name:"English"},
 {code:"tr",flag:"🇹🇷",name:"Türkçe"},
 {code:"ru",flag:"🇷🇺",name:"Русский"}
] as const;
export function SiteHeader() {
 const t=useTranslations("Navigation");
 const locale=useLocale();
 const pathname=usePathname();
 return <header className="site-header"><div className="header-inner"><Link href="/" className="brand" aria-label={t("home")}><span className="brand-mark brand-monogram" aria-hidden="true">gg</span><span>ggtools</span></Link><nav className="desktop-nav"><Link href="/" className="nav-link nav-link-home">{t("home")}</Link><Link href="/tools" className="nav-link nav-link-discover">{t("allTools")}</Link></nav><div className="header-actions"><details className="language-menu" onKeyDown={event=>{if(event.key==="Escape")event.currentTarget.open=false;}}><summary className="language-switch language-switch-button" aria-label={locale==="tr"?"Dil seç":locale==="ru"?"Выбрать язык":"Choose language"}><span className="language-switch-flag" aria-hidden="true">{languages.find(x=>x.code===locale)?.flag??"🌐"}</span></summary><nav className="language-menu-popover" aria-label={locale==="tr"?"Dil seçimi":locale==="ru"?"Выбор языка":"Language selection"}>{languages.map(lang=><Link key={lang.code} href={pathname} locale={lang.code} hrefLang={lang.code} className={lang.code===locale?"active":""}><span aria-hidden="true">{lang.flag}</span><span>{lang.name}</span>{lang.code===locale?<span className="language-current-mark">✓</span>:null}</Link>)}</nav></details><ThemeToggle/></div></div></header>;
}
