import { useTranslations } from "next-intl";
export function SiteFooter() {
 const t=useTranslations("Home");
 return <footer className="site-footer"><div className="footer-inner"><div className="brand footer-brand"><span className="brand-mark brand-monogram" aria-hidden="true">gg</span><span>ggtools</span></div><p>{t("footer")}</p><span className="footer-copyright">© {new Date().getFullYear()} ggtools</span></div></footer>;
}