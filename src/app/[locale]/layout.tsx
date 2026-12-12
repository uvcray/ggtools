import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "../globals.css";

export const metadata: Metadata = {\n  metadataBase: new URL("https://gunestools.vercel.app"),\n  alternates: { languages: { en: "/", tr: "/tr" } },\n  openGraph: { type: "website", siteName: "ggtools", title: "ggtools | Useful online tools", description: "Fast, privacy-conscious online tools for everyday digital work.", url: "https://gunestools.vercel.app" },\n  twitter: { card: "summary", title: "ggtools | Useful online tools", description: "Fast, privacy-conscious online tools for everyday digital work." },
  title: { default: "ggtools | Useful online tools", template: "%s | ggtools" },
  description: "A growing collection of practical online tools for everyday digital work.",
  applicationName: "ggtools"
};
export function generateStaticParams() { return routing.locales.map((locale) => ({ locale })); }

export default async function LocaleLayout({ children, params }: Readonly<{children:React.ReactNode;params:Promise<{locale:string}>}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  return <html lang={locale} suppressHydrationWarning><body><NextIntlClientProvider messages={messages}><ThemeProvider><SiteHeader /><main>{children}</main><SiteFooter /></ThemeProvider></NextIntlClientProvider></body></html>;
}