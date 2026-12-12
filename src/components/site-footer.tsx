import { Compass } from "lucide-react";
import { useTranslations } from "next-intl";
export function SiteFooter() {
 const t=useTranslations("Home");
 return <footer className="site-footer"><div className="footer-inner"><div className="brand footer-brand"><span className="brand-mark"><Compass size={17}/></span><span>explore<span className="brand-period">.</span></span></div><p>{t("footer")}</p><span className="footer-copyright">© {new Date().getFullYear()} Explore</span></div></footer>;
}