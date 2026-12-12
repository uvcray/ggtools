"use client";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { ThemeToggle } from "./theme-toggle";
const languages=[
 {code:"en",flag:"🇬🇧",name:"English"},
 {code:"tr",flag:"🇹🇷",name:"Türkçe"},
 {code:"es",flag:"🇪🇸",name:"Español"},
 {code:"ar",flag:"🇸🇦",name:"العربية"},
 {code:"ru",flag:"🇷🇺",name:"Русский"},
 {code:"fr",flag:"🇫🇷",name:"Français"}
] as const;
export function SiteHeader() {
 const t=useTranslations("Navigation");
 const locale=useLocale();
 const pathname=usePathname();
 return <header className="site-header"><div className="header-inner"><Link href="/" className="brand" aria-label="ggtools home"><span className="brand-mark brand-monogram" aria-hidden="true">gg</span><span>ggtools</span></Link><nav className="desktop-nav"><Link href="/" className="nav-link nav-link-home">{t("home")}</Link><Link href="/tools" className="nav-link nav-link-discover">{t("allTools")}</Link></nav><div className="header-actions"><details className="language-menu"><summary className="language-switch language-switch-button" aria-label="Choose language"><span className="language-switch-flag" aria-hidden="true">{languages.find(x=>x.code===locale)?.flag??"🌐"}</span></summary><div className="language-menu-popover" role="menu">{languages.map(lang=><Link key={lang.code} href={pathname} locale={lang.code} hrefLang={lang.code} role="menuitem" className={lang.code===locale?"active":""}><span aria-hidden="true">{lang.flag}</span><span>{lang.name}</span>{lang.code===locale?<span className="language-current-mark">✓</span>:null}</Link>)}</div></details><ThemeToggle/></div></div></header>;
}
