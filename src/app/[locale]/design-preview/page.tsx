import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { HeroComparison } from "@/components/design-preview/hero-comparison";

export const metadata: Metadata = {
  title: "Raykit Design Preview",
  robots: { index: false, follow: false }
};

export default async function DesignPreviewPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <HeroComparison locale={locale === "tr" ? "tr" : "en"} />;
}
