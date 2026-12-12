"use client";
import { Languages } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ThemeToggle } from "./theme-toggle";
export function SiteHeader() {
 const t=useTranslations("Navigation");
 return <header className="site-header"><div className="header-inner"><Link href="/" className="brand" aria-label="ggtools home"><span className="brand-mark brand-monogram" aria-hidden="true">gg</span><span>ggtools</span></Link><nav className="desktop-nav"><Link href="/" className="nav-link nav-link-home">{t("home")}</Link><Link href="/tools" className="nav-link nav-link-discover">{t("allTools")}</Link></nav><div className="header-actions"><a href="/" className="language-switch" aria-label={t("chooseLanguage")}><Languages size={15}/><span>{t("chooseLanguage")}</span></a><ThemeToggle/></div></div></header>;
}