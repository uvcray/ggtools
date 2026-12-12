import { useTranslations } from "next-intl";\nimport { Link } from "@/i18n/navigation";
export function SiteFooter() {
 const t=useTranslations("Home");
 return <footer className="site-footer"><div className="footer-inner"><div className="brand footer-brand"><span className="brand-mark brand-monogram" aria-hidden="true">gg</span><span>ggtools</span></div><p>{t("footer")}</p><nav className="footer-legal"><Link href="/about">{t("footerAbout")}</Link><Link href="/privacy">{t("footerPrivacy")}</Link><Link href="/terms">{t("footerTerms")}</Link></nav><span className="footer-copyright">© {new Date().getFullYear()} ggtools</span></div></footer>;
}