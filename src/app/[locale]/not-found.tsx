import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
export default async function LocaleNotFound() {
  const t = await getTranslations("NotFound");
  return (
    <section className="tool-page section-wrap">
      <div className="tool-page-heading">
        <span className="section-eyebrow">404</span>
        <h1>{t("title")}</h1>
        <p>{t("description")}</p>
      </div>
      <Link href="/tools" className="primary-button">
        {t("link")}
      </Link>
    </section>
  );
}
