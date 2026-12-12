import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://gunestools.vercel.app"),
  title: "ggtools | Useful online tools",
  description: "Fast, privacy-conscious online tools for everyday digital work.",
  applicationName: "ggtools"
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en" className="dark" suppressHydrationWarning><body>{children}</body></html>;
}