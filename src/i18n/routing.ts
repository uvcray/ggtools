import { defineRouting } from "next-intl/routing";
export const routing = defineRouting({
  locales: ["en", "tr", "es", "ar", "ru", "fr"],
  defaultLocale: "en",
  localePrefix: "always",
  localeDetection: true
});
