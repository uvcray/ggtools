"use client";
import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { ThemeToggle } from "./theme-toggle";
export function SiteHeader() {
 const t=useTranslations("Navigation"); const locale=useLocale(); const pathname=usePathname();
 return <header className="site-header"><div className="header-inner"><Link href="/" className="brand" aria-label="ggtools home"><span className="brand-mark brand-monogram" aria-hidden="true">gg</span><span>ggtools</span></Link><nav className="desktop-nav"><Link href="/" className="nav-link nav-link-home">{t("home")}</Link><Link href="/tools" className="nav-link nav-link-discover">{t("allTools")}</Link></nav><div className="header-actions"><Link href={pathname} locale={locale==="en"?"tr":"en"} className="language-switch">{locale==="en"?"TR":"EN"} <ArrowUpRight size={13}/></Link><ThemeToggle/></div></div></header>;
}