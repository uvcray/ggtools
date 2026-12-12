import { getTranslations,setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
export default async function LegalPage({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params;setRequestLocale(locale);const t=await getTranslations("Legal");
 const title=t("termsTitle");const intro=t("termsIntro");const body=t("termsBody");
 return <section className="tool-page section-wrap legal-page"><Link href="/" className="back-link">{t("backHome")}</Link><div className="tool-page-heading"><span className="section-eyebrow">GGTOOLS</span><h1>{title}</h1><p>{intro}</p></div><article className="legal-content">{body.split("\\n\\n").map((paragraph,i)=><p key={i}>{paragraph}</p>)}</article><p className="legal-updated">{t("lastUpdated")}</p></section>;
}
