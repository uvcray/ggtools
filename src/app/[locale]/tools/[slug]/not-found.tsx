import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
export default async function NotFound() {
  const t = await getTranslations("NotFound");
  return (
    <section className="tool-page section-wrap">
      <h1>{t("title")}</h1>
      <p>{t("description")}</p>
      <Link href="/tools">{t("link")}</Link>
    </section>
  );
}
