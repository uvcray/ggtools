import { defineRouting } from "next-intl/routing";
export const routing = defineRouting({
  locales: ["en", "tr", "es", "ru"],
  defaultLocale: "en",
  localePrefix: "always",
  localeDetection: false
});
