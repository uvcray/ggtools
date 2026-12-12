import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://gunestools.vercel.app"),
  title: { default: "ggtools | Useful online tools", template: "%s | ggtools" },
  description: "Fast, privacy-conscious online tools for everyday digital work.",
  applicationName: "ggtools",
  openGraph: { type: "website", siteName: "ggtools" },
  twitter: { card: "summary" }
};
export function generateStaticParams() { return routing.locales.map((locale) => ({ locale })); }
export default async function LocaleLayout({ children, params }: Readonly<{children:React.ReactNode;params:Promise<{locale:string}>}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  return <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className="dark" suppressHydrationWarning><body><NextIntlClientProvider messages={messages}><ThemeProvider><SiteHeader /><main>{children}</main><SiteFooter /></ThemeProvider></NextIntlClientProvider></body></html>;
}
