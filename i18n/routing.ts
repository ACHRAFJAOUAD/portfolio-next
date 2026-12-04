import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "fr", "ar"],
  // Fallback only, for browsers whose language matches none of `locales`.
  defaultLocale: "en",
  // Detect the visitor's language from the `Accept-Language` header (and the
  // `NEXT_LOCALE` cookie set by the language switcher) on first visit.
  localeDetection: true,
});

export type Locale = (typeof routing.locales)[number];
