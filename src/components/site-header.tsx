"use client";
import { ArrowUpRight, Compass } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { ThemeToggle } from "./theme-toggle";
export function SiteHeader() {
 const t=useTranslations("Navigation"); const locale=useLocale(); const pathname=usePathname();
 return <header className="site-header"><div className="header-inner"><Link href="/" className="brand" aria-label="Explore home"><span className="brand-mark"><Compass size={19}/></span><span>explore<span className="brand-period">.</span></span></Link><nav className="desktop-nav"><Link href="/" className="nav-link">{t("home")}</Link><Link href="/tools/text" className="nav-link">{t("allTools")}</Link></nav><div className="header-actions"><Link href={pathname} locale={locale==="en"?"tr":"en"} className="language-switch">{locale==="en"?"TR":"EN"} <ArrowUpRight size={13}/></Link><ThemeToggle/></div></div></header>;
}